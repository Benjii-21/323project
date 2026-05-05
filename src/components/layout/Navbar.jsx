import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, signOut } = useApp()
  const { pathname } = useLocation()

  const links = [
    { label: 'Explore', to: '/explore' },
    { label: 'Learn', to: '/learn' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-cb-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cb-blue text-white font-bold">C</span>
              <span className="font-bold text-xl text-cb-dark">Crypto App</span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {links.map(l => (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    pathname === l.to ? 'text-cb-dark bg-cb-gray-light' : 'text-cb-gray hover:text-cb-dark hover:bg-cb-gray-light'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="hidden md:flex items-center gap-3">
                <span className="text-sm text-cb-gray">Hi, {user.name}</span>
                <button onClick={signOut} className="btn-secondary py-2 text-sm">Sign out</button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-3">
                <Link to="/signin" className="btn-ghost">Sign in</Link>
                <Link to="/signup" className="btn-primary">Get started</Link>
              </div>
            )}

            <button
              className="md:hidden p-2 rounded-lg hover:bg-cb-gray-light"
              onClick={() => setOpen(!open)}
            >
              {open ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-cb-border bg-white animate-fade-in">
          <div className="px-4 py-4 space-y-2">
            {links.map(l => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 rounded-xl text-sm font-medium text-cb-gray hover:text-cb-dark hover:bg-cb-gray-light"
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-cb-border space-y-2">
              {user ? (
                <button onClick={() => { signOut(); setOpen(false) }} className="w-full btn-secondary text-center">
                  Sign out
                </button>
              ) : (
                <>
                  <Link to="/signin" onClick={() => setOpen(false)} className="block w-full btn-secondary text-center">Sign in</Link>
                  <Link to="/signup" onClick={() => setOpen(false)} className="block w-full btn-primary text-center">Get started</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
