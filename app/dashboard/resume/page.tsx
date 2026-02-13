'use client'

import { Suspense, useEffect, useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAppStore } from '@/store/useAppStore'

const STEPS = [
  { id: 'personal', label: 'Personal' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'summary', label: 'Summary' },
] as const

type Section = { id: string; type: string; content: string; sortOrder: number }
type Resume = {
  id: string
  title: string
  templateId: string
  linkedJobId: string | null
  atsScore: number | null
  atsFeedback: string | null
  sections: Section[]
}

const TEMPLATES = [
  { id: 'modern', label: 'Modern' },
  { id: 'classic', label: 'Classic' },
]

function ResumeBuilderContent() {
  const router = useRouter()
  const { selectedJobId } = useAppStore()
  const [resume, setResume] = useState<Resume | null>(null)
  const [loading, setLoading] = useState(true)
  const [step, setStep] = useState(0)
  const [atsLoading, setAtsLoading] = useState(false)
  const [atsResult, setAtsResult] = useState<{ score: number; feedback: string[] } | null>(null)

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const url = selectedJobId
          ? `/api/resume/data?jobId=${selectedJobId}`
          : '/api/resume/data'
        const res = await axios.get<Resume>(url)
        setResume(res.data)
      } catch (e: unknown) {
        if (axios.isAxiosError(e) && e.response?.status === 401) router.push('/login')
      } finally {
        setLoading(false)
      }
    }
    fetchResume()
  }, [selectedJobId, router])

  const updateSectionContent = async (sectionId: string, content: string) => {
    if (!resume) return
    try {
      await axios.patch('/api/resume/section', {
        resumeId: resume.id,
        sectionId,
        content,
      })
      setResume((prev) =>
        prev
          ? {
              ...prev,
              sections: prev.sections.map((s) =>
                s.id === sectionId ? { ...s, content } : s
              ),
            }
          : null
      )
    } catch {
      // keep optimistic update
    }
  }

  const runAtsScore = async () => {
    if (!resume) return
    setAtsLoading(true)
    setAtsResult(null)
    try {
      const res = await axios.post<{ score: number; feedback: string[] }>('/api/resume/ats', {
        resumeId: resume.id,
      })
      setAtsResult(res.data)
      setResume((prev) =>
        prev ? { ...prev, atsScore: res.data.score, atsFeedback: JSON.stringify(res.data.feedback) } : null
      )
    } finally {
      setAtsLoading(false)
    }
  }

  if (loading || !resume) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-sm text-slate-600">Loading resume…</p>
      </div>
    )
  }

  const currentSection = resume.sections[step]
  const personal = (() => {
    const s = resume.sections.find((x) => x.type === 'personal')
    if (!s) return {}
    try {
      return JSON.parse(s.content) as Record<string, string>
    } catch {
      return {}
    }
  })()
  type ExperienceEntry = { role?: string; company?: string; period?: string; bullets?: string[] }
  const experience = (() => {
    const s = resume.sections.find((x) => x.type === 'experience')
    if (!s) return [] as ExperienceEntry[]
    try {
      return JSON.parse(s.content) as ExperienceEntry[]
    } catch {
      return []
    }
  })()
  type EducationEntry = { degree?: string; institution?: string; year?: string }
  const education = (() => {
    const s = resume.sections.find((x) => x.type === 'education')
    if (!s) return [] as EducationEntry[]
    try {
      return JSON.parse(s.content) as EducationEntry[]
    } catch {
      return []
    }
  })()
  const skills = (() => {
    const s = resume.sections.find((x) => x.type === 'skills')
    if (!s) return []
    try {
      return JSON.parse(s.content) as string[]
    } catch {
      return []
    }
  })()
  const summaryText = (() => {
    const s = resume.sections.find((x) => x.type === 'summary')
    if (!s) return ''
    try {
      const v = JSON.parse(s.content)
      return typeof v === 'string' ? v : ''
    } catch {
      return ''
    }
  })()

  const canPrev = step > 0
  const canNext = step < STEPS.length - 1

  const goPrev = () => {
    if (canPrev) setStep((s) => Math.max(0, s - 1))
  }

  const goNext = () => {
    if (canNext) setStep((s) => Math.min(STEPS.length - 1, s + 1))
  }

  return (
    <>
      <header className="mb-4 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Resume Builder</h2>
          <p className="text-xs text-slate-600">
            Build an ATS-friendly resume. Select a job on the Jobs page to tailor for that role.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={runAtsScore}
            disabled={atsLoading}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            {atsLoading ? 'Scoring…' : 'Check ATS Score'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-800"
          >
            Print / Save PDF
          </button>
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-[1fr,1fr]">
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex gap-1">
              {STEPS.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStep(i)}
                  className={`rounded px-2 py-1 text-xs font-medium ${
                    step === i ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {currentSection?.type === 'personal' && (
              <div className="space-y-2 text-sm">
                <label className="block text-slate-700">Full name</label>
                <input
                  className="w-full rounded-md border border-slate-300 px-2 py-1.5"
                  value={personal.fullName ?? ''}
                  onChange={(e) => {
                    const next = { ...personal, fullName: e.target.value }
                    updateSectionContent(currentSection.id, JSON.stringify(next))
                  }}
                  placeholder="Your name"
                />
                <label className="block text-slate-700">Email</label>
                <input
                  type="email"
                  className="w-full rounded-md border border-slate-300 px-2 py-1.5"
                  value={personal.email ?? ''}
                  onChange={(e) => {
                    const next = { ...personal, email: e.target.value }
                    updateSectionContent(currentSection.id, JSON.stringify(next))
                  }}
                  placeholder="email@example.com"
                />
                <label className="block text-slate-700">Phone</label>
                <input
                  className="w-full rounded-md border border-slate-300 px-2 py-1.5"
                  value={personal.phone ?? ''}
                  onChange={(e) => {
                    const next = { ...personal, phone: e.target.value }
                    updateSectionContent(currentSection.id, JSON.stringify(next))
                  }}
                  placeholder="+1 234 567 8900"
                />
                <label className="block text-slate-700">Location</label>
                <input
                  className="w-full rounded-md border border-slate-300 px-2 py-1.5"
                  value={personal.location ?? ''}
                  onChange={(e) => {
                    const next = { ...personal, location: e.target.value }
                    updateSectionContent(currentSection.id, JSON.stringify(next))
                  }}
                  placeholder="City, Country"
                />
              </div>
            )}

            {currentSection?.type === 'experience' && (
              <div className="space-y-2 text-sm">
                <p className="text-slate-600">One entry per role. Use bullets for impact.</p>
                {(experience.length === 0 ? [{ role: '', company: '', period: '', bullets: [] }] : experience).map((exp, idx) => (
                  <div key={idx} className="rounded border border-slate-200 p-2">
                    <input
                      className="mb-1 w-full rounded border border-slate-300 px-2 py-1 text-xs"
                      placeholder="Job title"
                      value={exp.role ?? ''}
                      onChange={(e) => {
                        const next = [...experience]
                        next[idx] = { ...next[idx], role: e.target.value }
                    updateSectionContent(currentSection.id, JSON.stringify(next))
                  }}
                />
                <input
                  className="mb-1 w-full rounded border border-slate-300 px-2 py-1 text-xs"
                  placeholder="Company"
                  value={exp.company ?? ''}
                  onChange={(e) => {
                    const next = [...experience]
                    next[idx] = { ...next[idx], company: e.target.value }
                    updateSectionContent(currentSection.id, JSON.stringify(next))
                  }}
                />
                <input
                  className="mb-1 w-full rounded border border-slate-300 px-2 py-1 text-xs"
                  placeholder="Period (e.g. 2020 – Present)"
                  value={exp.period ?? ''}
                  onChange={(e) => {
                    const next = [...experience]
                    next[idx] = { ...next[idx], period: e.target.value }
                    updateSectionContent(currentSection.id, JSON.stringify(next))
                  }}
                />
                <textarea
                  className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                  placeholder="Bullets (one per line)"
                  rows={3}
                  value={(exp.bullets ?? []).join('\n')}
                  onChange={(e) => {
                    const next = [...experience]
                    next[idx] = {
                      ...next[idx],
                      bullets: e.target.value.split('\n').filter(Boolean),
                    }
                    updateSectionContent(currentSection.id, JSON.stringify(next))
                  }}
                />
                  </div>
                ))}
                    <button
                  type="button"
                  onClick={() => {
                    const base = experience.length === 0 ? [] : experience
                    const next = [...base, { role: '', company: '', period: '', bullets: [] }]
                    updateSectionContent(currentSection.id, JSON.stringify(next))
                  }}
                  className="text-xs text-slate-600 underline hover:text-slate-900"
                >
                  + Add experience
                </button>
              </div>
            )}

            {currentSection?.type === 'education' && (
              <div className="space-y-2 text-sm">
                {(education.length === 0 ? [{ degree: '', institution: '', year: '' }] : education).map((ed, idx) => (
                  <div key={idx} className="flex gap-2 rounded border border-slate-200 p-2">
                    <input
                      className="flex-1 rounded border border-slate-300 px-2 py-1 text-xs"
                      placeholder="Degree"
                      value={ed.degree ?? ''}
                      onChange={(e) => {
                        const next = [...education]
                        next[idx] = { ...next[idx], degree: e.target.value }
                        updateSectionContent(currentSection.id, JSON.stringify(next))
                      }}
                    />
                    <input
                      className="flex-1 rounded border border-slate-300 px-2 py-1 text-xs"
                      placeholder="Institution"
                      value={ed.institution ?? ''}
                      onChange={(e) => {
                        const next = [...education]
                        next[idx] = { ...next[idx], institution: e.target.value }
                        updateSectionContent(currentSection.id, JSON.stringify(next))
                      }}
                    />
                    <input
                      className="w-20 rounded border border-slate-300 px-2 py-1 text-xs"
                      placeholder="Year"
                      value={ed.year ?? ''}
                      onChange={(e) => {
                        const next = [...education]
                        next[idx] = { ...next[idx], year: e.target.value }
                        updateSectionContent(currentSection.id, JSON.stringify(next))
                      }}
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    const base = education.length === 0 ? [] : education
                    const next = [...base, { degree: '', institution: '', year: '' }]
                    updateSectionContent(currentSection.id, JSON.stringify(next))
                  }}
                  className="text-xs text-slate-600 underline hover:text-slate-900"
                >
                  + Add education
                </button>
              </div>
            )}

            {currentSection?.type === 'skills' && (
              <div className="space-y-2 text-sm">
                <p className="text-slate-600">Comma-separated or one per line.</p>
                <textarea
                  className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                  rows={4}
                  value={Array.isArray(skills) ? skills.join(', ') : ''}
                  onChange={(e) => {
                    const list = e.target.value
                      .split(/[\n,]/)
                      .map((s) => s.trim())
                      .filter(Boolean)
                    updateSectionContent(currentSection.id, JSON.stringify(list))
                  }}
                  placeholder="e.g. JavaScript, React, Node.js, Python"
                />
              </div>
            )}

            {currentSection?.type === 'summary' && (
              <div className="space-y-2 text-sm">
                <label className="block text-slate-700">Professional summary</label>
                <textarea
                  className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                  rows={5}
                  value={summaryText}
                  onChange={(e) =>
                    updateSectionContent(currentSection.id, JSON.stringify(e.target.value))
                  }
                  placeholder="2–4 sentences about your experience and goals."
                />
              </div>
            )}

            <div className="mt-4 flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={goPrev}
                disabled={!canPrev}
                className="rounded border border-slate-300 px-3 py-1 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                Previous
              </button>
              <span className="text-slate-500">
                Step {step + 1} of {STEPS.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                disabled={!canNext}
                className="rounded border border-slate-900 bg-slate-900 px-3 py-1 font-medium text-white hover:bg-slate-800 disabled:bg-slate-400 disabled:border-slate-400"
              >
                Next
              </button>
            </div>
          </div>

          {atsResult && (
            <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="mb-2 text-sm font-semibold text-slate-900">
                ATS Score: {atsResult.score}/100
              </h3>
              <ul className="list-inside list-disc text-xs text-slate-600">
                {atsResult.feedback.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm print:border-0 print:shadow-none">
          <div className="resume-preview text-sm text-slate-800">
            <h1 className="mb-1 text-xl font-bold text-slate-900">
              {personal.fullName || 'Your Name'}
            </h1>
            <p className="mb-4 text-xs text-slate-600">
              {[personal.email, personal.phone, personal.location].filter(Boolean).join(' · ')}
            </p>
            {summaryText && (
              <section className="mb-4">
                <h2 className="border-b border-slate-300 pb-1 text-xs font-semibold uppercase text-slate-500">
                  Summary
                </h2>
                <p className="mt-1">{summaryText}</p>
              </section>
            )}
            {experience.length > 0 && (
              <section className="mb-4">
                <h2 className="border-b border-slate-300 pb-1 text-xs font-semibold uppercase text-slate-500">
                  Experience
                </h2>
                {experience.map((exp, i) => (
                  <div key={i} className="mt-2">
                    <div className="font-semibold">{exp.role || 'Role'}</div>
                    <div className="text-slate-600">
                      {exp.company} {exp.period && `· ${exp.period}`}
                    </div>
                    {(exp.bullets ?? []).length > 0 && (
                      <ul className="ml-4 mt-1 list-disc text-slate-700">
                        {(exp.bullets ?? []).map((b, j) => (
                          <li key={j}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </section>
            )}
            {education.length > 0 && (
              <section className="mb-4">
                <h2 className="border-b border-slate-300 pb-1 text-xs font-semibold uppercase text-slate-500">
                  Education
                </h2>
                {education.map((ed, i) => (
                  <div key={i} className="mt-2">
                    <span className="font-semibold">{ed.degree}</span>
                    {ed.institution && `, ${ed.institution}`}
                    {ed.year && ` · ${ed.year}`}
                  </div>
                ))}
              </section>
            )}
            {skills.length > 0 && (
              <section>
                <h2 className="border-b border-slate-300 pb-1 text-xs font-semibold uppercase text-slate-500">
                  Skills
                </h2>
                <p className="mt-1">{skills.join(', ')}</p>
              </section>
            )}
          </div>
        </div>
      </div>

      {selectedJobId && (
        <p className="mt-4 text-xs text-slate-500">
          Resume is linked to selected job. Change it on the <Link href="/dashboard" className="underline">Jobs</Link> page.
        </p>
      )}
    </>
  )
}

export default function ResumeBuilderPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-12">
          <p className="text-sm text-slate-600">Loading…</p>
        </div>
      }
    >
      <ResumeBuilderContent />
    </Suspense>
  )
}
