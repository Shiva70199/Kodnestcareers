import { prisma } from '../prisma'

export async function updateApplicationStatus(
  userId: string,
  jobId: string,
  status: string,
) {
  const appliedDate = status === 'applied' || status === 'rejected' || status === 'selected' ? new Date() : null
  const app = await prisma.application.upsert({
    where: {
      userId_jobId: { userId, jobId },
    },
    update: {
      status,
      ...(appliedDate && { appliedDate }),
    },
    create: {
      userId,
      jobId,
      status,
      ...(appliedDate && { appliedDate }),
    },
  })

  return app
}

export async function getStats(userId: string) {
  const [saved, applied, rejected, selected, archived] = await Promise.all([
    prisma.application.count({ where: { userId, status: 'saved' } }),
    prisma.application.count({ where: { userId, status: 'applied' } }),
    prisma.application.count({ where: { userId, status: 'rejected' } }),
    prisma.application.count({ where: { userId, status: 'selected' } }),
    prisma.application.count({ where: { userId, status: 'archived' } }),
  ])
  return { saved, applied, rejected, selected, archived }
}

