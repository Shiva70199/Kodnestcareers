import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_PATHS = ['/', '/login', '/register']
const AUTH_PATHS = ['/login', '/register']
const ADMIN_PREFIX = '/admin'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get('jobe_token')?.value

  const isPublic = PUBLIC_PATHS.includes(pathname) || pathname.startsWith('/api/auth')
  const isAuthRoute = AUTH_PATHS.some((p) => pathname.startsWith(p))
  const isAdminRoute = pathname.startsWith(ADMIN_PREFIX)

  if (isPublic && !pathname.startsWith('/api')) {
    if (token && isAuthRoute) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
    return NextResponse.next()
  }

  if (pathname.startsWith('/api')) {
    return NextResponse.next()
  }

  if (!token) {
    if (!isPublic) {
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('from', pathname)
      return NextResponse.redirect(loginUrl)
    }
    return NextResponse.next()
  }

  if (isAdminRoute) {
    try {
      const payload = JSON.parse(
        atob((token.split('.')[1] ?? '').replace(/-/g, '+').replace(/_/g, '/'))
      ) as { role?: string }
      if (payload.role !== 'admin') {
        return NextResponse.redirect(new URL('/dashboard', request.url))
      }
    } catch {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
