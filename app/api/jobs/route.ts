import { NextResponse } from 'next/server'
import { jobFilterSchema } from '@/lib/validation'
import { listJobs } from '@/lib/services/jobService'
import { getCurrentUser } from '@/lib/auth'

export async function GET(request: Request) {
  const user = await getCurrentUser()
  const { searchParams } = new URL(request.url)
  const filters = jobFilterSchema.parse({
    location: searchParams.get('location') || undefined,
    jobType: searchParams.get('jobType') || undefined,
    q: searchParams.get('q') || undefined,
  })

  const jobs = await listJobs(filters, user?.id)
  return NextResponse.json({ jobs })
}

