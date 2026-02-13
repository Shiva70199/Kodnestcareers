import { NextResponse } from 'next/server'
import OpenAI from 'openai'
import { resumeRequestSchema } from '@/lib/validation'
import { prisma } from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: 'OpenAI API key not configured on server.' },
      { status: 500 },
    )
  }

  const json = await request.json()
  const parsed = resumeRequestSchema.parse(json)

  const job = await prisma.job.findUnique({ where: { id: parsed.jobId } })
  if (!job) {
    return NextResponse.json({ error: 'Job not found' }, { status: 404 })
  }

  const prompt = `
You are an ATS-aware resume assistant.

User profile:
${parsed.profile}

Target job:
Title: ${job.title}
Company: ${job.company}
Location: ${job.location}
Description: ${job.description}

Return a JSON object with:
- summary: a concise professional summary tailored to this job (3-4 sentences)
- bullets: an array of 3-5 bullet points improving the user's experience for this role
`

  const completion = await openai.chat.completions.create({
    model: 'gpt-4.1-mini',
    messages: [
      { role: 'system', content: 'You write concise, ATS-optimized resume content.' },
      { role: 'user', content: prompt },
    ],
    response_format: { type: 'json_object' },
  })

  const content = completion.choices[0]?.message?.content || '{}'
  const parsedResponse = JSON.parse(content) as {
    summary: string
    bullets: string[]
  }

  return NextResponse.json(parsedResponse)
}

