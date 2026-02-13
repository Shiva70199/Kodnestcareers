import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { getProfile, updateProfile } from '@/lib/services/profileService'
import { z } from 'zod'

const updateProfileSchema = z.object({
  headline: z.string().optional(),
  summary: z.string().optional(),
  skills: z.array(z.string()).optional(),
  location: z.string().optional(),
  preferredRoles: z.array(z.string()).optional(),
  notificationCadence: z.enum(['instant', 'daily', 'weekly']).optional(),
})

export async function GET() {
  const user = await getCurrentUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const profile = await getProfile(user.id)
  return NextResponse.json(profile)
}

export async function PATCH(request: Request) {
  const user = await getCurrentUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const json = await request.json()
    const data = updateProfileSchema.parse(json)
    const profile = await updateProfile(user.id, data)
    return NextResponse.json(profile)
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Invalid request'
    return NextResponse.json({ error: message }, { status: 400 })
  }
}
