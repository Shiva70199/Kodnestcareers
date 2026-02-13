'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'

type Profile = {
  id: string
  headline: string | null
  summary: string | null
  skills: string[]
  location: string | null
  preferredRoles: string[]
  notificationCadence: 'instant' | 'daily' | 'weekly'
}

export default function ProfilePage() {
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get<Profile>('/api/profile')
        setProfile(res.data)
      } catch (err: any) {
        if (axios.isAxiosError(err) && err.response?.status === 401) {
          router.push('/login')
        } else {
          setError('Failed to load profile')
        }
      } finally {
        setLoading(false)
      }
    }
    fetchProfile()
  }, [router])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!profile) return
    setSaving(true)
    setError(null)
    try {
      const payload = {
        headline: profile.headline ?? '',
        summary: profile.summary ?? '',
        skills: profile.skills,
        location: profile.location ?? '',
        preferredRoles: profile.preferredRoles,
        notificationCadence: profile.notificationCadence,
      }
      const res = await axios.patch<Profile>('/api/profile', payload)
      setProfile(res.data)
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Failed to save profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading || !profile) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-sm text-slate-600">Loading profile…</p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl space-y-4">
      <header className="mb-2">
        <h2 className="text-lg font-semibold text-slate-900">Profile</h2>
        <p className="text-xs text-slate-600">
          Your skills and preferences are used across jobs, resume, and prep modules.
        </p>
      </header>

      <form onSubmit={handleSave} className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Headline</label>
            <input
              className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
              value={profile.headline ?? ''}
              onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
              placeholder="e.g. Aspiring Full Stack Developer"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Location</label>
            <input
              className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
              value={profile.location ?? ''}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              placeholder="City, Country"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">Summary</label>
          <textarea
            className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
            rows={4}
            value={profile.summary ?? ''}
            onChange={(e) => setProfile({ ...profile, summary: e.target.value })}
            placeholder="Short summary of your background and goals."
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Skills</label>
            <textarea
              className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
              rows={3}
              value={profile.skills.join(', ')}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  skills: e.target.value
                    .split(/[,\n]/)
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              placeholder="e.g. JavaScript, React, Node.js, SQL"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Preferred roles</label>
            <textarea
              className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
              rows={3}
              value={profile.preferredRoles.join(', ')}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  preferredRoles: e.target.value
                    .split(/[,\n]/)
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              placeholder="e.g. Frontend Developer, Full Stack Engineer"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">Notification cadence</label>
          <select
            className="w-full max-w-xs rounded-md border border-slate-300 px-2 py-1.5 text-sm"
            value={profile.notificationCadence}
            onChange={(e) =>
              setProfile({
                ...profile,
                notificationCadence: e.target.value as Profile['notificationCadence'],
              })
            }
          >
            <option value="instant">Instant</option>
            <option value="daily">Daily digest</option>
            <option value="weekly">Weekly digest</option>
          </select>
        </div>

        {error && <p className="text-xs text-red-600">{error}</p>}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-slate-900 px-4 py-1.5 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-60"
          >
            {saving ? 'Saving…' : 'Save profile'}
          </button>
        </div>
      </form>
    </div>
  )
}

