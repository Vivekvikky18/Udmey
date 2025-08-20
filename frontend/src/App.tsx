import { Route, Routes } from 'react-router-dom'
import { Toaster } from './components/Toaster'
import { Navbar } from './components/Navbar'
import { HomePage } from './pages/HomePage'
import { CourseDetailsPage } from './pages/CourseDetailsPage'
import { DashboardPage } from './pages/DashboardPage'
import { AdminPage } from './pages/AdminPage'
import { AuthPage } from './pages/AuthPage'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/course/:id" element={<CourseDetailsPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </main>
      <Toaster />
    </div>
  )
}

export default App

