import { prisma } from '../prisma'

export interface JobFilters {
  location?: string
  jobType?: string
  q?: string
}

export type JobInput = {
  title: string
  company: string
  location: string
  salary: string | null
  jobType: string
  description: string
  source: string
  url: string
}

export async function listJobs(filters: JobFilters, userId?: string) {
  const where: any = {}

  if (filters.location) {
    where.location = { contains: filters.location, mode: 'insensitive' }
  }

  if (filters.jobType) {
    where.jobType = { equals: filters.jobType, mode: 'insensitive' }
  }

  if (filters.q) {
    where.OR = [
      { title: { contains: filters.q, mode: 'insensitive' } },
      { description: { contains: filters.q, mode: 'insensitive' } },
    ]
  }

  if (userId === undefined) {
    return prisma.job.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: 100,
    })
  }

  const jobs = await prisma.job.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    take: 100,
    include: {
      applications: {
        where: { userId },
        take: 1,
        select: { status: true },
      },
    },
  })

  return jobs.map((job) => {
    const app = job.applications?.[0]
    return {
      ...job,
      applications: undefined,
      myStatus: app?.status ?? 'new',
    }
  })
}

export async function upsertJobs(jobs: JobInput[]): Promise<void> {
  for (const job of jobs) {
    try {
      await prisma.job.upsert({
        where: {
          title_company_location: {
            title: job.title,
            company: job.company,
            location: job.location,
          },
        },
        update: {
          description: job.description,
          salary: job.salary,
          jobType: job.jobType,
          source: job.source,
          url: job.url,
        },
        create: job,
      })
    } catch (e) {
      // ignore single record errors to keep scraping robust
      // in production, log this to an error tracker
      console.error('Failed to upsert job', job.title, e)
    }
  }
}

