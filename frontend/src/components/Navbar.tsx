import { Link } from 'react-router-dom'

export function Navbar() {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 py-4 flex items-center gap-4">
        <Link to="/" className="font-bold text-xl">U-Learn</Link>
        <nav className="ml-auto flex items-center gap-4 text-sm">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/admin">Admin</Link>
        </nav>
      </div>
    </header>
  )
}

