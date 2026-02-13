import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { updateSection } from '@/lib/services/resumeService'

export async function PATCH(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const json = await request.json()
  const { resumeId, sectionId, content } = json as {
    resumeId: string
    sectionId: string
    content: string
  }
  if (!resumeId || !sectionId || content === undefined) {
    return NextResponse.json({ error: 'resumeId, sectionId, content required' }, { status: 400 })
  }
  const section = await updateSection(user.id, resumeId, sectionId, content)
  if (!section) return NextResponse.json({ error: 'Section not found' }, { status: 404 })
  return NextResponse.json(section)
}
