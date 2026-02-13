import { NextResponse } from 'next/server'
import { applicationSchema } from '@/lib/validation'
import { updateApplicationStatus, getStats } from '@/lib/services/applicationService'
import { getCurrentUser } from '@/lib/auth'

export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const json = await request.json()
  const parsed = applicationSchema.parse(json)

  const app = await updateApplicationStatus(user.id, parsed.jobId, parsed.status)
  const stats = await getStats(user.id)

  return NextResponse.json({ application: app, stats })
}

export async function GET() {
  const user = await getCurrentUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const stats = await getStats(user.id)
  return NextResponse.json({ stats })
}

