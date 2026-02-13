'use client'

import { Suspense, useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useFiltersStore } from '@/store/useFiltersStore'
import { useAppStore } from '@/store/useAppStore'

type Job = {
  id: string
  title: string
  company: string
  location: string
  salary: string | null
  jobType: string
  description: string
  source: string
  url: string
  createdAt: string
  myStatus?: string
}

type Stats = {
  saved: number
  applied: number
  rejected: number
  selected: number
  archived: number
}

type ResumeResponse = {
  summary: string
  bullets: string[]
}

function DashboardContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [jobs, setJobs] = useState<Job[]>([])
  const [stats, setStats] = useState<Stats | null>(null)
  const [loadingJobs, setLoadingJobs] = useState(true)
  const [loadingStats, setLoadingStats] = useState(true)
  const [resumeForJob, setResumeForJob] = useState<string | null>(null)
  const [profile, setProfile] = useState('')
  const [resumeResult, setResumeResult] = useState<ResumeResponse | null>(null)
  const [resumeLoading, setResumeLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    location,
    jobType,
    q,
    setLocation,
    setJobType,
    setQ,
  } = useFiltersStore()
  const { selectedJobId, setSelectedJobId } = useAppStore()

  // initialise filters from URL
  useEffect(() => {
    const loc = searchParams.get('location') || ''
    const jt = searchParams.get('jobType') || ''
    const query = searchParams.get('q') || ''
    setLocation(loc)
    setJobType(jt)
    setQ(query)
  }, [searchParams, setLocation, setJobType, setQ])

  // sync URL when filters change
  useEffect(() => {
    const params = new URLSearchParams()
    if (location) params.set('location', location)
    if (jobType) params.set('jobType', jobType)
    if (q) params.set('q', q)
    const search = params.toString()
    router.replace(`/dashboard${search ? `?${search}` : ''}`)
  }, [location, jobType, q, router])

  // fetch jobs whenever filters change
  useEffect(() => {
    const fetchJobs = async () => {
      setLoadingJobs(true)
      try {
        const res = await axios.get('/api/jobs', {
          params: { location, jobType, q },
        })
        setJobs(res.data.jobs || [])
      } catch (err: any) {
        if (err?.response?.status === 401) {
          router.push('/login')
        } else {
          setError('Failed to load jobs')
        }
      } finally {
        setLoadingJobs(false)
      }
    }
    fetchJobs()
  }, [location, jobType, q, router])

  useEffect(() => {
    const fetchStats = async () => {
      setLoadingStats(true)
      try {
        const res = await axios.get('/api/applications')
        setStats(res.data.stats)
      } catch (err: any) {
        if (err?.response?.status === 401) {
          router.push('/login')
        }
      } finally {
        setLoadingStats(false)
      }
    }
    fetchStats()
  }, [router])

  async function updateStatus(jobId: string, status: string) {
    try {
      const res = await axios.post('/api/applications', { jobId, status })
      setStats(res.data.stats)
    } catch (err: any) {
      if (err?.response?.status === 401) {
        router.push('/login')
      }
    }
  }

  const filteredCount = useMemo(() => jobs.length, [jobs])

  async function generateResume(jobId: string) {
    if (!profile.trim()) {
      setError('Please paste a short profile before generating.')
      return
    }
    setError(null)
    setResumeLoading(true)
    setResumeForJob(jobId)
    try {
      const res = await axios.post<ResumeResponse>('/api/resume', {
        jobId,
        profile,
      })
      setResumeResult(res.data)
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Failed to generate resume')
    } finally {
      setResumeLoading(false)
    }
  }

  return (
    <>
        <header className="mb-4 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm text-slate-500 sm:hidden">
            <Link href="/dashboard" className="hover:text-slate-700">Jobs</Link>
            <span>/</span>
            <Link href="/dashboard/resume" className="hover:text-slate-700">Resume</Link>
            <span>/</span>
            <Link href="/dashboard/prep" className="hover:text-slate-700">Prep</Link>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Jobs</h2>
            <p className="text-xs text-slate-600">
              Discover and track opportunities. Save a job to tailor your resume and prep plan.
            </p>
          </div>
          {stats && (
            <div className="flex flex-wrap gap-2 text-xs">
              <div className="rounded-md bg-white px-3 py-2 shadow-sm">
                <div className="text-slate-500">Saved</div>
                <div className="text-base font-semibold text-slate-900">{stats.saved}</div>
              </div>
              <div className="rounded-md bg-white px-3 py-2 shadow-sm">
                <div className="text-slate-500">Applied</div>
                <div className="text-base font-semibold text-slate-900">{stats.applied}</div>
              </div>
              <div className="rounded-md bg-white px-3 py-2 shadow-sm">
                <div className="text-slate-500">Rejected</div>
                <div className="text-base font-semibold text-slate-900">{stats.rejected}</div>
              </div>
              <div className="rounded-md bg-white px-3 py-2 shadow-sm">
                <div className="text-slate-500">Selected</div>
                <div className="text-base font-semibold text-slate-900">{stats.selected}</div>
              </div>
              <div className="rounded-md bg-white px-3 py-2 shadow-sm">
                <div className="text-slate-500">Archived</div>
                <div className="text-base font-semibold text-slate-900">{stats.archived}</div>
              </div>
            </div>
          )}
        </header>

        <div className="mb-4 grid gap-4 md:grid-cols-[2fr,1.3fr]">
          {/* Filters & jobs */}
          <section className="space-y-3">
            <div className="rounded-md border border-gray-200 bg-white p-3 shadow-sm">
              <div className="mb-2 flex flex-wrap gap-2 text-xs">
                <div className="flex-1 min-w-[140px]">
                  <label className="mb-1 block text-gray-700">Location</label>
                  <input
                    className="w-full rounded-md border border-gray-300 px-2 py-1 text-xs focus:border-gray-900 focus:outline-none"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Remote, Berlin, Bengaluru"
                  />
                </div>
                <div className="flex-1 min-w-[140px]">
                  <label className="mb-1 block text-gray-700">Job Type</label>
                  <input
                    className="w-full rounded-md border border-gray-300 px-2 py-1 text-xs focus:border-gray-900 focus:outline-none"
                    value={jobType}
                    onChange={(e) => setJobType(e.target.value)}
                    placeholder="Full-time, Remote, Contract"
                  />
                </div>
                <div className="flex-1 min-w-[160px]">
                  <label className="mb-1 block text-gray-700">Keyword</label>
                  <input
                    className="w-full rounded-md border border-gray-300 px-2 py-1 text-xs focus:border-gray-900 focus:outline-none"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Title or description"
                  />
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Filters are applied server-side and reflected in the URL. Showing{' '}
                <span className="font-semibold text-gray-900">{filteredCount}</span> jobs.
              </p>
            </div>
            <div className="min-h-[200px] rounded-md border border-gray-200 bg-white p-3 shadow-sm">
              {loadingJobs ? (
                <p className="text-xs text-gray-600">Loading jobs…</p>
              ) : jobs.length === 0 ? (
                <p className="text-xs text-gray-600">
                  No jobs found yet. Scraping runs hourly; try again shortly.
                </p>
              ) : (
                <ul className="space-y-2 text-xs">
                  {jobs.map((job) => (
                    <li
                      key={job.id}
                      className="flex flex-col gap-1 rounded-md border border-gray-200 bg-white p-2"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-1">
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{job.title}</div>
                          <div className="text-[11px] text-gray-600">
                            {job.company} · {job.location}
                          </div>
                        </div>
                        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] text-gray-700">
                          {job.source}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <div className="text-[11px] text-gray-600">
                          {job.jobType} {job.salary && `· ${job.salary}`}
                        </div>
                        <div className="flex gap-1">
                          <a
                            href={job.url}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-md border border-slate-300 px-2 py-0.5 text-[11px] text-slate-800 hover:bg-slate-50"
                          >
                            View
                          </a>
                          <button
                            type="button"
                            onClick={() => setSelectedJobId(selectedJobId === job.id ? null : job.id)}
                            className={`rounded-md px-2 py-0.5 text-[11px] ${selectedJobId === job.id ? 'bg-slate-900 text-white' : 'border border-slate-300 text-slate-700 hover:bg-slate-50'}`}
                          >
                            Use for Resume & Prep
                          </button>
                          <select
                            className="rounded-md border border-slate-300 px-1 py-0.5 text-[11px]"
                            value={job.myStatus === 'Not Applied' ? 'new' : (job.myStatus ?? 'new')}
                            onChange={(e) => updateStatus(job.id, e.target.value)}
                          >
                            <option value="new">New</option>
                            <option value="saved">Saved</option>
                            <option value="applied">Applied</option>
                            <option value="rejected">Rejected</option>
                            <option value="selected">Selected</option>
                            <option value="archived">Archived</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedJobId(job.id)
                              generateResume(job.id)
                            }}
                            className="rounded-md bg-gray-900 px-2 py-0.5 text-[11px] font-medium text-white hover:bg-gray-800"
                          >
                            Resume
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          {/* Profile & AI resume */}
          <section className="space-y-3">
            <div className="rounded-md border border-gray-200 bg-white p-3 shadow-sm">
              <h3 className="mb-1 text-sm font-semibold text-gray-900">
                Profile for tailoring
              </h3>
              <p className="mb-2 text-xs text-gray-600">
                Paste a short profile (experience, stack, domains). It will be used with the
                selected job description.
              </p>
              <textarea
                className="h-28 w-full rounded-md border border-gray-300 px-2 py-1 text-xs focus:border-gray-900 focus:outline-none"
                value={profile}
                onChange={(e) => setProfile(e.target.value)}
                placeholder="Example: 5+ years as full-stack engineer working with React, Node.js, and PostgreSQL..."
              />
            </div>
            <div className="min-h-[160px] rounded-md border border-gray-200 bg-white p-3 shadow-sm">
              <h3 className="mb-1 text-sm font-semibold text-gray-900">
                Tailored resume content
              </h3>
              {resumeLoading && (
                <p className="text-xs text-gray-600">
                  Generating resume for selected job…
                </p>
              )}
              {!resumeLoading && !resumeResult && (
                <p className="text-xs text-gray-600">
                  Select a job and click &quot;Resume&quot; to generate a tailored summary and
                  bullet points.
                </p>
              )}
              {resumeResult && (
                <div className="space-y-2 text-xs">
                  <p className="font-semibold text-gray-900">Summary</p>
                  <p className="text-gray-700">{resumeResult.summary}</p>
                  <p className="pt-1 font-semibold text-gray-900">Experience bullets</p>
                  <ul className="list-disc pl-4 text-gray-700">
                    {resumeResult.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              )}
              {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
            </div>
          </section>
        </div>
    </>
  )
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-gray-50">
          <p className="text-sm text-gray-600">Loading dashboard…</p>
        </main>
      }
    >
      <DashboardContent />
    </Suspense>
  )
}

