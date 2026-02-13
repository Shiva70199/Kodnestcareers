import { prisma } from '../prisma'
import OpenAI from 'openai'

const ROUNDS = ['aptitude', 'coding', 'technical', 'hr'] as const

const openai =
  process.env.OPENAI_API_KEY
    ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
    : null

export async function getOrCreatePrepPlan(userId: string, jobId: string) {
  const job = await prisma.job.findUnique({ where: { id: jobId } })
  if (!job) return null

  const existing = await prisma.prepPlan.findUnique({
    where: { userId_jobId: { userId, jobId } },
    include: { tasks: { orderBy: { sortOrder: 'asc' } } },
  })
  if (existing) return existing

  const extractedSkills = extractSkillsFromText(job.description)
  const aiTasks = await maybeGenerateAiTasks(job.title, job.description)

  const baseTasks: AiTask[] = [
    { round: 'aptitude', title: 'Quantitative aptitude practice', description: 'Practice speed and accuracy' },
    { round: 'aptitude', title: 'Logical reasoning', description: 'Patterns and sequences' },
    { round: 'coding', title: 'Data structures & algorithms', description: 'Arrays, trees, graphs, DP' },
    { round: 'coding', title: 'Language proficiency', description: 'Code in your chosen language' },
    { round: 'technical', title: 'Domain knowledge from JD', description: 'Review job description requirements' },
    { round: 'technical', title: 'System design basics', description: 'If relevant to role' },
    { round: 'hr', title: 'Prepare STAR stories', description: 'Situation, Task, Action, Result' },
    { round: 'hr', title: 'Company research', description: 'Values, products, recent news' },
  ]

  const sourceTasks: AiTask[] = aiTasks && aiTasks.length > 0 ? aiTasks : baseTasks

  const tasksToCreate = sourceTasks.map((t, idx) => ({
    round: t.round,
    title: t.title,
    description: t.description,
    sortOrder: idx,
  }))

  return prisma.prepPlan.create({
    data: {
      userId,
      jobId,
      jobTitle: job.title,
      company: job.company,
      extractedSkills,
      roundCategories: [...ROUNDS],
      tasks: {
        create: tasksToCreate,
      },
    },
    include: { tasks: { orderBy: { sortOrder: 'asc' } } },
  })
}

function extractSkillsFromText(text: string): string[] {
  const lower = text.toLowerCase()
  const skillKeywords = [
    'javascript', 'java', 'python', 'react', 'node', 'sql', 'aws', 'typescript',
    'html', 'css', 'angular', 'vue', 'mongodb', 'postgresql', 'docker', 'kubernetes',
    'machine learning', 'data structures', 'algorithms', 'system design',
  ]
  const found = skillKeywords.filter((s) => lower.includes(s))
  return [...new Set(found)].slice(0, 15)
}

type AiTask = {
  round: (typeof ROUNDS)[number]
  title: string
  description: string
}

async function maybeGenerateAiTasks(
  jobTitle: string,
  jobDescription: string,
): Promise<AiTask[] | null> {
  if (!openai) return null
  try {
    const prompt = `
You are helping create an interview preparation checklist.

Job title: ${jobTitle}
Job description:
${jobDescription}

Rounds: aptitude, coding, technical, hr.

Return a JSON object with a "tasks" array where each item has:
- round: one of "aptitude" | "coding" | "technical" | "hr"
- title: short task name
- description: 1-line description

Focus tasks on what this JD really needs.
`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4.1-mini',
      messages: [
        { role: 'system', content: 'You generate concise, practical interview prep checklists.' },
        { role: 'user', content: prompt },
      ],
      response_format: { type: 'json_object' },
    })

    const content = completion.choices[0]?.message?.content || '{}'
    const parsed = JSON.parse(content) as { tasks?: { round: string; title: string; description: string }[] }
    if (!parsed.tasks || !Array.isArray(parsed.tasks)) return null

    const validRounds = new Set(ROUNDS)
    const mapped: AiTask[] = parsed.tasks
      .map((t) => ({
        round: t.round.toLowerCase() as AiTask['round'],
        title: t.title.trim(),
        description: t.description.trim(),
      }))
      .filter(
        (t) =>
          t.title &&
          t.description &&
          validRounds.has(t.round),
      )

    return mapped.slice(0, 24)
  } catch (e) {
    console.error('[prepService] AI prep task generation failed', e)
    return null
  }
}

export async function updateTaskCompletion(
  userId: string,
  taskId: string,
  completed: boolean
) {
  const task = await prisma.prepTask.findFirst({
    where: { id: taskId, plan: { userId } },
  })
  if (!task) return null
  const updated = await prisma.prepTask.update({
    where: { id: taskId },
    data: {
      completed,
      completedAt: completed ? new Date() : null,
    },
  })
  const plan = await prisma.prepPlan.findUnique({
    where: { id: task.planId },
    include: { tasks: true },
  })
  let readinessScore: number | null = null
  if (plan) {
    const done = plan.tasks.filter((t) => (t.id === taskId ? completed : t.completed)).length
    const total = plan.tasks.length
    readinessScore = total > 0 ? Math.round((done / total) * 100) : 0
    await prisma.prepPlan.update({
      where: { id: plan.id },
      data: { readinessScore },
    })
  }
  return { task: updated, readinessScore }
}

export async function listPrepPlans(userId: string) {
  return prisma.prepPlan.findMany({
    where: { userId },
    include: { tasks: { orderBy: { sortOrder: 'asc' } } },
    orderBy: { updatedAt: 'desc' },
  })
}
