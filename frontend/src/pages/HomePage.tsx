import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'

type Course = {
  _id: string
  title: string
  thumbnailUrl?: string
  averageRating?: number
  priceCents: number
  instructor?: { name: string }
}

export function HomePage() {
  const [courses, setCourses] = useState<Course[]>([])

  useEffect(() => {
    api.get('/courses').then((res) => setCourses(res.data.courses))
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Trending Courses</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {courses.map((c) => (
          <Link key={c._id} to={`/course/${c._id}`} className="bg-white rounded shadow hover:shadow-md transition">
            <img src={c.thumbnailUrl || 'https://via.placeholder.com/640x360?text=Course'} className="w-full h-40 object-cover rounded-t" />
            <div className="p-3">
              <div className="font-medium line-clamp-2 min-h-[3rem]">{c.title}</div>
              <div className="text-sm text-gray-600">{c.instructor?.name}</div>
              <div className="text-sm">⭐ {c.averageRating?.toFixed?.(1) || 'New'}</div>
              <div className="font-semibold mt-2">${(c.priceCents / 100).toFixed(2)}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

