import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { computeAtsScore } from '@/lib/services/resumeService'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const json = await request.json()
  const resumeId = (json as { resumeId?: string }).resumeId
  if (!resumeId) return NextResponse.json({ error: 'resumeId required' }, { status: 400 })
  const resume = await prisma.resume.findFirst({
    where: { id: resumeId, userId: user.id },
  })
  if (!resume) return NextResponse.json({ error: 'Resume not found' }, { status: 404 })
  const result = await computeAtsScore(resumeId)
  return NextResponse.json(result)
}
