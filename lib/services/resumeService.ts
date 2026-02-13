import { prisma } from '../prisma'

const SECTION_TYPES = ['personal', 'experience', 'education', 'skills', 'summary'] as const

export interface ResumeSectionInput {
  type: (typeof SECTION_TYPES)[number]
  content: string
  sortOrder?: number
}

export async function getOrCreateResume(userId: string, linkedJobId?: string | null) {
  let resume = await prisma.resume.findFirst({
    where: { userId },
    orderBy: { updatedAt: 'desc' },
    include: { sections: { orderBy: { sortOrder: 'asc' } } },
  })
  if (!resume) {
    resume = await prisma.resume.create({
      data: {
        userId,
        linkedJobId: linkedJobId ?? undefined,
        sections: {
          create: SECTION_TYPES.map((type, i) => ({
            type,
            content: type === 'personal' ? '{}' : '[]',
            sortOrder: i,
          })),
        },
      },
      include: { sections: { orderBy: { sortOrder: 'asc' } } },
    })
  }
  if (linkedJobId && resume.linkedJobId !== linkedJobId) {
    resume = await prisma.resume.update({
      where: { id: resume.id },
      data: { linkedJobId },
      include: { sections: { orderBy: { sortOrder: 'asc' } } },
    })
  }
  return resume
}

export async function updateResume(
  userId: string,
  resumeId: string,
  data: { title?: string; templateId?: string; linkedJobId?: string | null }
) {
  const resume = await prisma.resume.findFirst({
    where: { id: resumeId, userId },
  })
  if (!resume) return null
  return prisma.resume.update({
    where: { id: resumeId },
    data,
    include: { sections: { orderBy: { sortOrder: 'asc' } } },
  })
}

export async function updateSection(
  userId: string,
  resumeId: string,
  sectionId: string,
  content: string
) {
  const section = await prisma.resumeSection.findFirst({
    where: { id: sectionId, resume: { userId, id: resumeId } },
  })
  if (!section) return null
  return prisma.resumeSection.update({
    where: { id: sectionId },
    data: { content },
  })
}

export async function computeAtsScore(resumeId: string): Promise<{ score: number; feedback: string[] }> {
  const resume = await prisma.resume.findUnique({
    where: { id: resumeId },
    include: { sections: { orderBy: { sortOrder: 'asc' } } },
  })
  if (!resume) return { score: 0, feedback: ['Resume not found'] }
  const feedback: string[] = []
  let score = 50
  for (const sec of resume.sections) {
    try {
      const content = JSON.parse(sec.content)
      if (sec.type === 'personal') {
        if (content.fullName) score += 5
        else feedback.push('Add your full name in Personal info')
        if (content.email) score += 5
        else feedback.push('Add email in Personal info')
        if (content.phone) score += 3
      }
      if (sec.type === 'summary' && typeof content === 'string' && content.length > 50) {
        score += 10
      } else if (sec.type === 'summary') {
        feedback.push('Write a summary of at least 50 characters')
      }
      if (sec.type === 'experience' && Array.isArray(content) && content.length > 0) {
        score += 10
      } else if (sec.type === 'experience') {
        feedback.push('Add at least one experience entry')
      }
      if (sec.type === 'skills' && Array.isArray(content) && content.length >= 3) {
        score += 7
      } else if (sec.type === 'skills') {
        feedback.push('Add at least 3 skills')
      }
    } catch {
      feedback.push(`Invalid content in ${sec.type} section`)
    }
  }
  score = Math.min(100, Math.max(0, score))
  await prisma.resume.update({
    where: { id: resumeId },
    data: { atsScore: score, atsFeedback: JSON.stringify(feedback) },
  })
  return { score, feedback }
}
