import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { updateTaskCompletion } from '@/lib/services/prepService'

export async function PATCH(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const json = await request.json()
  const { taskId, completed } = json as { taskId?: string; completed?: boolean }
  if (!taskId || typeof completed !== 'boolean') {
    return NextResponse.json({ error: 'taskId and completed required' }, { status: 400 })
  }
  const result = await updateTaskCompletion(user.id, taskId, completed)
  if (!result) return NextResponse.json({ error: 'Task not found' }, { status: 404 })
  return NextResponse.json(result)
}
