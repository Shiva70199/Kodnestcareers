'use client'

import { Suspense, useEffect, useState } from 'react'
import axios from 'axios'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/store/useAppStore'

type PrepTask = {
  id: string
  round: string
  title: string
  description: string | null
  completed: boolean
  completedAt: string | null
  sortOrder: number
}

type PrepPlan = {
  id: string
  jobId: string
  jobTitle: string | null
  company: string | null
  extractedSkills: string[]
  roundCategories: string[]
  readinessScore: number | null
  tasks: PrepTask[]
}

function PrepContent() {
  const router = useRouter()
  const { selectedJobId, setSelectedJobId } = useAppStore()
  const [plan, setPlan] = useState<PrepPlan | null>(null)
  const [plans, setPlans] = useState<PrepPlan[]>([])
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await axios.get<{ plans: PrepPlan[] }>('/api/prep')
        setPlans(res.data.plans)
        if (selectedJobId) {
          const existing = res.data.plans.find((p) => p.jobId === selectedJobId)
          if (existing) setPlan(existing)
        } else if (res.data.plans.length > 0) {
          setPlan(res.data.plans[0] ?? null)
        }
      } catch (e) {
        if (axios.isAxiosError(e) && e.response?.status === 401) router.push('/login')
      } finally {
        setLoading(false)
      }
    }
    fetchPlans()
  }, [selectedJobId, router])

  useEffect(() => {
    if (!selectedJobId) return
    const exists = plans.some((p) => p.jobId === selectedJobId)
    if (exists) {
      setPlan(plans.find((p) => p.jobId === selectedJobId) ?? null)
      return
    }
    const createPlan = async () => {
      setCreating(true)
      try {
        const res = await axios.post<PrepPlan>('/api/prep', { jobId: selectedJobId })
        setPlan(res.data)
        setPlans((prev) => [res.data, ...prev.filter((p) => p.id !== res.data.id)])
      } catch {
        setPlan(null)
      } finally {
        setCreating(false)
      }
    }
    void createPlan()
  }, [selectedJobId, plans])

  const toggleTask = async (taskId: string, completed: boolean) => {
    try {
      const res = await axios.patch<{ task: PrepTask; readinessScore: number | null }>('/api/prep/task', {
        taskId,
        completed,
      })
      setPlan((prev) =>
        prev
          ? {
              ...prev,
              tasks: prev.tasks.map((t) =>
                t.id === taskId
                  ? {
                      ...t,
                      completed: res.data.task.completed,
                      completedAt: res.data.task.completedAt,
                    }
                  : t
              ),
              readinessScore: res.data.readinessScore ?? prev.readinessScore,
            }
          : null
      )
    } catch {
      // revert on error
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-sm text-slate-600">Loading prep plans…</p>
      </div>
    )
  }

  const rounds = ['aptitude', 'coding', 'technical', 'hr']

  return (
    <>
      <header className="mb-4 sm:mb-6">
        <h2 className="text-lg font-semibold text-slate-900">Placement Prep</h2>
        <p className="text-xs text-slate-600">
          JD-driven checklist for aptitude, coding, technical, and HR rounds. Select a job on the Jobs page to generate a plan.
        </p>
      </header>

      {!selectedJobId && plans.length === 0 && (
        <div className="rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm">
          <p className="text-sm text-slate-600">
            No prep plan yet. Go to <Link href="/dashboard" className="font-medium text-slate-900 underline">Jobs</Link>, pick a job, and click &quot;Use for Resume & Prep&quot; to create a plan.
          </p>
        </div>
      )}

      {selectedJobId && !plan && creating && (
        <div className="rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm">
          <p className="text-sm text-slate-600">Creating prep plan for selected job…</p>
        </div>
      )}

      {plan && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div>
              <h3 className="font-semibold text-slate-900">{plan.jobTitle ?? 'Job'}</h3>
              <p className="text-xs text-slate-600">{plan.company}</p>
              {plan.extractedSkills.length > 0 && (
                <p className="mt-1 text-xs text-slate-500">
                  Skills from JD: {plan.extractedSkills.join(', ')}
                </p>
              )}
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-slate-900">
                {plan.readinessScore ?? 0}%
              </div>
              <div className="text-xs text-slate-500">Readiness</div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {rounds.map((round) => {
              const tasks = plan.tasks.filter((t) => t.round === round)
              if (tasks.length === 0) return null
              const done = tasks.filter((t) => t.completed).length
              return (
                <div
                  key={round}
                  className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <h4 className="mb-2 border-b border-slate-200 pb-1 text-sm font-semibold capitalize text-slate-800">
                    {round} ({done}/{tasks.length})
                  </h4>
                  <ul className="space-y-2">
                    {tasks.map((task) => (
                      <li key={task.id} className="flex items-start gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={(e) => toggleTask(task.id, e.target.checked)}
                          className="mt-1 rounded border-slate-300"
                        />
                        <div>
                          <span className={task.completed ? 'text-slate-500 line-through' : 'text-slate-800'}>
                            {task.title}
                          </span>
                          {task.description && (
                            <p className="text-xs text-slate-500">{task.description}</p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>

          {selectedJobId && (
            <p className="text-xs text-slate-500">
              Linked to selected job. Change on <Link href="/dashboard" className="underline">Jobs</Link> or clear selection.
            </p>
          )}
        </div>
      )}

      {plans.length > 1 && !selectedJobId && (
        <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <h4 className="mb-2 text-sm font-semibold text-slate-800">Other plans</h4>
          <ul className="space-y-1 text-sm">
            {plans
              .filter((p) => p.id !== plan?.id)
              .map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setPlan(p)}
                    className="text-slate-600 underline hover:text-slate-900"
                  >
                    {p.jobTitle} at {p.company}
                  </button>
                </li>
              ))}
          </ul>
        </div>
      )}
    </>
  )
}

export default function PrepPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-12">
          <p className="text-sm text-slate-600">Loading…</p>
        </div>
      }
    >
      <PrepContent />
    </Suspense>
  )
}
