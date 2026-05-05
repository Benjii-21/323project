import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useApp()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) return setError('Please fill in all fields')

    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    signIn(email)
    navigate('/')
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-cb-gray-light flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md animate-slide-up">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 bg-cb-blue rounded-full flex items-center justify-center">
              <span className="text-white font-bold">₿</span>
            </div>
            <span className="text-2xl font-bold text-cb-dark">Crypto App</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-cb-border shadow-sm p-8">
          <h1 className="text-2xl font-bold text-cb-dark mb-1">Sign in</h1>
          <p className="text-sm text-cb-gray mb-6">
            Don't have an account?{' '}
            <Link to="/signup" className="text-cb-blue font-medium">Create one</Link>
          </p>
          <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mb-6">
            Demo app - do not use your real password.
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-cb-red flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <p className="text-sm text-cb-red">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-cb-dark mb-1.5">Email address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="name@example.com"
                required
                className="input-field"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-medium text-cb-dark">Password</label>
                <Link to="#" className="text-xs text-cb-blue">Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="input-field pr-12"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-cb-gray hover:text-cb-dark">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={showPw ? "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" : "M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"} />
                  </svg>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-cb-blue hover:bg-cb-blue-dark text-white font-semibold py-4 rounded-xl text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading && <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>}
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-cb-border" /></div>
            <div className="relative flex justify-center"><span className="bg-white px-3 text-xs text-cb-gray">Or continue with</span></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[{ label: 'Google', icon: 'G' }, { label: 'Apple', icon: '🍎' }].map(p => (
              <button key={p.label} className="flex items-center justify-center gap-2 border border-cb-border rounded-xl py-3 text-sm font-medium text-cb-dark hover:bg-cb-gray-light transition-colors">
                <span className="font-bold text-base">{p.icon}</span>
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs text-cb-gray text-center mt-6">
          By signing in, you agree to our <Link to="#" className="text-cb-blue hover:underline">Terms</Link> and <Link to="#" className="text-cb-blue hover:underline">Privacy Policy</Link>
        </p>
      </div>
    </div>
  )
}
