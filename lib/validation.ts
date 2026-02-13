import { z } from 'zod'

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
})

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

export const jobFilterSchema = z.object({
  location: z.string().optional(),
  jobType: z.string().optional(),
  q: z.string().optional(),
})

export const JOB_TRACKING_STATUSES = ['new', 'saved', 'applied', 'rejected', 'selected', 'archived'] as const
export type JobTrackingStatus = (typeof JOB_TRACKING_STATUSES)[number]

export const applicationSchema = z.object({
  jobId: z.string().cuid(),
  status: z.enum(JOB_TRACKING_STATUSES),
})

export const resumeRequestSchema = z.object({
  jobId: z.string().cuid(),
  profile: z.string().min(20),
})

