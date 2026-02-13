import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { getOrCreateResume, updateResume, updateSection, computeAtsScore } from '@/lib/services/resumeService'
import { z } from 'zod'

export async function GET(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { searchParams } = new URL(request.url)
  const linkedJobId = searchParams.get('jobId') || undefined
  const resume = await getOrCreateResume(user.id, linkedJobId)
  return NextResponse.json(resume)
}

const updateResumeSchema = z.object({
  title: z.string().optional(),
  templateId: z.string().optional(),
  linkedJobId: z.string().cuid().nullable().optional(),
})

export async function PATCH(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const json = await request.json()
    const { resumeId, ...data } = json as { resumeId: string } & z.infer<typeof updateResumeSchema>
    if (!resumeId) return NextResponse.json({ error: 'resumeId required' }, { status: 400 })
    const parsed = updateResumeSchema.parse(data)
    const resume = await updateResume(user.id, resumeId, parsed)
    if (!resume) return NextResponse.json({ error: 'Resume not found' }, { status: 404 })
    return NextResponse.json(resume)
  } catch (e) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}
