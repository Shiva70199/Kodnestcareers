import { prisma } from '../prisma'

export interface ProfileInput {
  headline?: string
  summary?: string
  skills?: string[]
  location?: string
  preferredRoles?: string[]
  notificationCadence?: string
}

export async function getProfile(userId: string) {
  let profile = await prisma.profile.findUnique({
    where: { userId },
  })
  if (!profile) {
    profile = await prisma.profile.create({
      data: { userId },
    })
  }
  return profile
}

export async function updateProfile(userId: string, data: ProfileInput) {
  return prisma.profile.upsert({
    where: { userId },
    update: {
      ...(data.headline !== undefined && { headline: data.headline }),
      ...(data.summary !== undefined && { summary: data.summary }),
      ...(data.skills !== undefined && { skills: data.skills }),
      ...(data.location !== undefined && { location: data.location }),
      ...(data.preferredRoles !== undefined && { preferredRoles: data.preferredRoles }),
      ...(data.notificationCadence !== undefined && {
        notificationCadence: data.notificationCadence,
      }),
    },
    create: {
      userId,
      headline: data.headline,
      summary: data.summary,
      skills: data.skills ?? [],
      location: data.location,
      preferredRoles: data.preferredRoles ?? [],
      notificationCadence: data.notificationCadence ?? 'daily',
    },
  })
}
