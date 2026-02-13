import express from 'express'
import cors from 'cors'

const app = express()
const port = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

// --- Mock "different sources" ---
const sourceAJobs = [
  {
    id: 'A-1',
    source: 'Portal A',
    title: 'Senior Frontend Engineer',
    company: 'Aurora Labs',
    location: 'Bengaluru, India',
    salaryRange: '₹32–40 LPA',
    type: 'Full-time',
    mode: 'Hybrid',
    skills: ['React', 'TypeScript', 'Design Systems', 'Accessibility'],
  },
  {
    id: 'A-2',
    source: 'Portal A',
    title: 'Backend Engineer (Go)',
    company: 'Helio Cloud',
    location: 'Berlin, Germany',
    salaryRange: '€80k–95k',
    type: 'Contract',
    mode: 'Remote',
    skills: ['Go', 'Distributed Systems', 'PostgreSQL'],
  },
]

const sourceBJobs = [
  {
    id: 'B-1',
    source: 'Portal B',
    title: 'Data Scientist (NLP)',
    company: 'Orion Intelligence',
    location: 'Remote (India / EU)',
    salaryRange: '$120k–145k',
    type: 'Full-time',
    mode: 'Remote',
    skills: ['Python', 'Transformers', 'MLOps', 'Prompt Engineering'],
  },
  {
    id: 'B-2',
    source: 'Company Careers',
    title: 'Product Engineer',
    company: 'Northwind Careers',
    location: 'Pune, India',
    salaryRange: '₹22–30 LPA',
    type: 'Full-time',
    mode: 'On-site',
    skills: ['Full‑stack', 'Node.js', 'System Design'],
  },
]

// in‑memory application state for demo
const jobsWithStatus = {}

function getAllJobs() {
  const merged = [...sourceAJobs, ...sourceBJobs]
  return merged.map((job) => ({
    ...job,
    status: jobsWithStatus[job.id] ?? 'Not Applied',
  }))
}

// --- REST endpoints ---

app.get('/api/jobs', (req, res) => {
  res.json({
    jobs: getAllJobs(),
    lastUpdated: new Date().toISOString(),
  })
})

app.post('/api/jobs/:id/status', (req, res) => {
  const { id } = req.params
  const { status } = req.body ?? {}
  if (!['Not Applied', 'Applied', 'Rejected', 'Selected'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' })
  }
  jobsWithStatus[id] = status

  const payload = {
    type: 'status-updated',
    jobId: id,
    status,
    at: new Date().toISOString(),
  }

  // push to all SSE clients
  sseClients.forEach((res) => {
    res.write(`data: ${JSON.stringify(payload)}\n\n`)
  })

  return res.json({ ok: true })
})

// --- Notifications (mock) ---
const baseNotifications = [
  {
    id: 1,
    type: 'job',
    title: '3 new matches for “Senior Frontend Engineer”',
    meta: 'Based on React, TypeScript, Design Systems',
    timeAgo: 'Just now',
  },
  {
    id: 2,
    type: 'application',
    title: 'Aurora Labs – Applied',
    meta: 'Your profile passed initial ATS screening',
    timeAgo: '18 min ago',
  },
  {
    id: 3,
    type: 'interview',
    title: 'Technical interview – Northwind Careers',
    meta: 'Tomorrow, 4:30 PM • System Design + Coding',
    timeAgo: '2 hrs ago',
  },
  {
    id: 4,
    type: 'job',
    title: 'Orion Intelligence opened a new NLP role',
    meta: 'Strong overlap with your AI/NLP skills',
    timeAgo: 'Today • 9:10 AM',
  },
]

app.get('/api/notifications', (req, res) => {
  res.json({
    notifications: baseNotifications,
  })
})

// --- Server‑Sent Events for "real time" updates ---
const sseClients = new Set()

app.get('/api/stream', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  })

  res.write(`data: ${JSON.stringify({ type: 'connected', at: new Date().toISOString() })}\n\n`)

  sseClients.add(res)
  req.on('close', () => {
    sseClients.delete(res)
  })
})

// Periodically emit a "heartbeat" so the UI can treat it as a live system.
setInterval(() => {
  if (sseClients.size === 0) return
  const payload = { type: 'heartbeat', at: new Date().toISOString() }
  sseClients.forEach((res) => {
    res.write(`data: ${JSON.stringify(payload)}\n\n`)
  })
}, 25000)

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`[job-ecosystem] API server listening on http://localhost:${port}`)
})

