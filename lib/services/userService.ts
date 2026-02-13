import { prisma } from '../prisma'
import { hashPassword, verifyPassword, signJwt } from '../auth'

export async function registerUser(name: string, email: string, password: string) {
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    throw new Error('Email already registered')
  }

  const hashed = await hashPassword(password)
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashed,
    },
  })

  const token = signJwt({
    userId: user.id,
    email: user.email,
    role: (user as { role?: string }).role ?? 'student',
  })
  return { user, token }
}

export async function loginUser(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    throw new Error('Invalid credentials')
  }

  const ok = await verifyPassword(password, user.password)
  if (!ok) {
    throw new Error('Invalid credentials')
  }

  const token = signJwt({
    userId: user.id,
    email: user.email,
    role: (user as { role?: string }).role ?? 'student',
  })
  return { user, token }
}

