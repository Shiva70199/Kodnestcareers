'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'

function NavLink({
  href,
  children,
  active,
}: {
  href: string
  children: React.ReactNode
  active: boolean
}) {
  return (
    <Link
      href={href}
      className={`block rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100 ${
        active ? 'bg-slate-900 font-medium text-white hover:bg-slate-800 hover:text-white' : ''
      }`}
    >
      {children}
    </Link>
  )
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [loggingOut, setLoggingOut] = useState(false)

  async function handleLogout() {
    try {
      setLoggingOut(true)
      await fetch('/api/auth/logout', { method: 'POST' })
      router.push('/login')
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <main className="flex min-h-screen bg-slate-50">
      <aside className="hidden w-56 shrink-0 border-r border-slate-200 bg-white px-4 py-6 sm:flex sm:flex-col sm:justify-between">
        <div>
          <h1 className="mb-6 text-lg font-semibold text-slate-900">KodNestCareers</h1>
          <nav className="space-y-1 text-sm">
            <NavLink href="/dashboard" active={pathname === '/dashboard'}>
              Jobs
            </NavLink>
            <NavLink href="/dashboard/resume" active={pathname === '/dashboard/resume'}>
              Resume Builder
            </NavLink>
            <NavLink href="/dashboard/prep" active={pathname === '/dashboard/prep'}>
              Placement Prep
            </NavLink>
            <NavLink href="/dashboard/profile" active={pathname === '/dashboard/profile'}>
              Profile
            </NavLink>
          </nav>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="mt-4 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-60"
        >
          {loggingOut ? 'Logging out…' : 'Logout'}
        </button>
      </aside>
      <section className="min-w-0 flex-1 px-4 py-4 sm:px-6 sm:py-6">
        {children}
      </section>
    </main>
  )
}
