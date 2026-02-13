import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { getOrCreatePrepPlan, listPrepPlans } from '@/lib/services/prepService'

export async function GET() {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const plans = await listPrepPlans(user.id)
  return NextResponse.json({ plans })
}

export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const json = await request.json()
  const jobId = (json as { jobId?: string }).jobId
  if (!jobId) return NextResponse.json({ error: 'jobId required' }, { status: 400 })
  const plan = await getOrCreatePrepPlan(user.id, jobId)
  if (!plan) return NextResponse.json({ error: 'Job not found' }, { status: 404 })
  return NextResponse.json(plan)
}
