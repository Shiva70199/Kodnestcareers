import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { registerSchema } from '@/lib/validation'
import { registerUser } from '@/lib/services/userService'

export async function POST(request: Request) {
  try {
    const json = await request.json()
    const parsed = registerSchema.parse(json)

    const { user, token } = await registerUser(parsed.name, parsed.email, parsed.password)

    const response = NextResponse.json({
      user: { id: user.id, name: user.name, email: user.email },
    })

    const cookieStore = await cookies()
    cookieStore.set('jobe_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    })

    return response
  } catch (err: any) {
    const message = err?.message || 'Registration failed'
    return NextResponse.json({ error: message }, { status: 400 })
  }
}

