import { useEffect, useState } from 'react'
import { api } from '../lib/api'

type Enrollment = { _id: string; course: { title: string }; user: { name: string; email: string } }

export function DashboardPage() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])

  useEffect(() => {
    api.get('/courses/instructor/enrollments/me', { requireAuth: true }).then((res) => setEnrollments(res.data.enrollments)).catch(() => {})
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Instructor Dashboard</h1>
      <div className="bg-white rounded shadow divide-y">
        {enrollments.map((e) => (
          <div key={e._id} className="p-3 text-sm flex justify-between">
            <div>
              <div className="font-medium">{e.course.title}</div>
              <div className="text-gray-600">{e.user.name} • {e.user.email}</div>
            </div>
          </div>
        ))}
        {enrollments.length === 0 && <div className="p-4 text-gray-600">No enrollments yet.</div>}
      </div>
    </div>
  )
}

