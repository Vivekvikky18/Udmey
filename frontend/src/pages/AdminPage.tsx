import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts'

type Stats = { usersCount: number; instructorsCount: number; coursesPendingApproval: number; totalRevenueCents: number }

export function AdminPage() {
  const [stats, setStats] = useState<Stats | null>(null)

  useEffect(() => {
    api.get('/admin/stats', { requireAuth: true }).then((res) => setStats(res.data)).catch(() => {})
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Admin Dashboard</h1>
      {!stats ? null : (
        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-white rounded shadow p-4"><div className="text-sm text-gray-600">Users</div><div className="text-2xl font-semibold">{stats.usersCount}</div></div>
          <div className="bg-white rounded shadow p-4"><div className="text-sm text-gray-600">Instructors</div><div className="text-2xl font-semibold">{stats.instructorsCount}</div></div>
          <div className="bg-white rounded shadow p-4"><div className="text-sm text-gray-600">Pending Courses</div><div className="text-2xl font-semibold">{stats.coursesPendingApproval}</div></div>
          <div className="bg-white rounded shadow p-4"><div className="text-sm text-gray-600">Revenue</div><div className="text-2xl font-semibold">${(stats.totalRevenueCents/100).toFixed(2)}</div></div>
          <div className="md:col-span-4 bg-white rounded shadow p-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[{ name: 'Jan', value: 0 }, { name: 'Now', value: stats.totalRevenueCents/100 }] }>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#4f46e5" fill="#c7d2fe" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  )
}

