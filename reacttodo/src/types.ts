// React Talking point #1: These TypeScript types mirror the C# DTO records so the contract stays clear on both sides of the API.
export type TodoUser = {
  id: number
  name: string
  email: string
}

export type TodoTask = {
  id: number
  title: string
  description: string
  scheduledDay: DayName
  isCompleted: boolean
  completedAtUtc: string | null
  completedOnDay: DayName | null
  assignedUserId: number | null
  assignedUserName: string | null
}

export type Dashboard = {
  users: TodoUser[]
  tasks: TodoTask[]
}

export type DayName =
  | 'Sunday'
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'

export const dayNames: DayName[] = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]
