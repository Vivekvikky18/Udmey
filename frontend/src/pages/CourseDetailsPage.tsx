import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../lib/api'

type Course = {
  _id: string
  title: string
  description: string
  thumbnailUrl?: string
  lessons: { title: string; freePreview?: boolean }[]
  instructor?: { name: string }
  priceCents: number
  averageRating?: number
}

export function CourseDetailsPage() {
  const { id } = useParams()
  const [course, setCourse] = useState<Course | null>(null)

  useEffect(() => {
    if (!id) return
    api.get(`/courses/${id}`).then((res) => setCourse(res.data.course))
  }, [id])

  if (!course) return null

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <h1 className="text-2xl font-semibold">{course.title}</h1>
        <p className="text-gray-700 mt-2">{course.description}</p>
        <h2 className="mt-6 font-medium">Curriculum</h2>
        <ul className="mt-2 space-y-2">
          {course.lessons?.map((l, i) => (
            <li key={i} className="flex items-center gap-2 text-sm">
              <span className="inline-flex w-2 h-2 rounded-full bg-gray-400"></span>
              {l.title}
              {l.freePreview ? <span className="text-emerald-600">(Preview)</span> : null}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <img src={course.thumbnailUrl || 'https://via.placeholder.com/640x360?text=Course'} className="w-full rounded" />
        <div className="mt-3 p-3 bg-white rounded shadow">
          <div className="text-2xl font-semibold">${(course.priceCents / 100).toFixed(2)}</div>
          <div className="text-sm">⭐ {course.averageRating?.toFixed?.(1) || 'New'}</div>
          <button className="mt-3 w-full bg-indigo-600 text-white rounded py-2" onClick={async()=>{
            const token = localStorage.getItem('token');
            if (!token) { window.location.href='/auth'; return }
            const res = await api.post('/payments/stripe/session', { courseId: course._id, amountCents: course.priceCents, currency: 'USD' }, { requireAuth: true })
            window.location.href = res.data.url
          }}>Buy Now</button>
        </div>
      </div>
    </div>
  )
}

