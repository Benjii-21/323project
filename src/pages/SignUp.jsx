import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function PwStrength({ password }) {
  if (!password) return null

  const checks = [
    password.length >= 8,
    /\d/.test(password),
    /[A-Z]/.test(password),
    /[!@#$%^&*]/.test(password),
  ]
  const strength = checks.filter(Boolean).length
  const colors = ['', 'bg-red-400', 'bg-yellow-400', 'bg-blue-400', 'bg-green-400']
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong']
  const textColors = ['', 'text-red-500', 'text-yellow-600', 'text-blue-600', 'text-green-600']

  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[1,2,3,4].map(i => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= strength ? colors[strength] : 'bg-gray-200'}`} />
        ))}
      </div>
      <p className={`text-xs font-medium ${textColors[strength]}`}>{labels[strength]}</p>
    </div>
  )
}

export default function SignUp() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', confirmPassword: '', agreeTerms: false, agreeAge: false })
  const [showPw, setShowPw] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const { signUp } = useApp()
  const navigate = useNavigate()

  const set = (k, v) => {
    setForm(p => ({ ...p, [k]: v }))
    if (errors[k]) setErrors(p => ({ ...p, [k]: '' }))
  }

  const validateStep1 = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.lastName.trim()) e.lastName = 'Required'
    if (!form.email.trim()) e.email = 'Required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    setErrors(e)
    return !Object.keys(e).length
  }

  const validateStep2 = () => {
    const e = {}
    if (!form.password) e.password = 'Required'
    else if (form.password.length < 8) e.password = 'At least 8 characters'
    if (!form.confirmPassword) e.confirmPassword = 'Required'
    else if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords don't match"
    if (!form.agreeTerms) e.agreeTerms = 'Required'
    if (!form.agreeAge) e.agreeAge = 'Required'
    setErrors(e)
    return !Object.keys(e).length
  }

  const next = () => validateStep1() && setStep(2)

  const submit = async (e) => {
    e.preventDefault()
    if (!validateStep2()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    signUp(form.email, `${form.firstName} ${form.lastName}`)
    navigate('/')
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
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-cb-dark">Create your account</h1>
            <p className="text-sm text-cb-gray mt-1">Already have an account? <Link to="/signin" className="text-cb-blue font-medium">Sign in</Link></p>
            <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mt-3">
              Demo app - do not use your real password.
            </p>
          </div>

          <div className="flex items-center gap-3 mb-7">
            {[1, 2].map(s => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${s <= step ? 'bg-cb-blue text-white' : 'bg-gray-200 text-cb-gray'}`}>
                  {s < step ? '✓' : s}
                </div>
                <span className={`text-xs font-medium ${s <= step ? 'text-cb-dark' : 'text-cb-gray'}`}>{s === 1 ? 'Personal info' : 'Security'}</span>
                {s < 2 && <div className={`flex-1 h-0.5 ${step > s ? 'bg-cb-blue' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>

          <form onSubmit={submit}>
            {step === 1 && (
              <div className="space-y-4 animate-fade-in">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-cb-dark mb-1.5">First name</label>
                    <input type="text" value={form.firstName} onChange={e => set('firstName', e.target.value)} placeholder="John" className={`input-field ${errors.firstName ? 'border-cb-red' : ''}`} />
                    {errors.firstName && <p className="text-xs text-cb-red mt-1">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-cb-dark mb-1.5">Last name</label>
                    <input type="text" value={form.lastName} onChange={e => set('lastName', e.target.value)} placeholder="Doe" className={`input-field ${errors.lastName ? 'border-cb-red' : ''}`} />
                    {errors.lastName && <p className="text-xs text-cb-red mt-1">{errors.lastName}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-cb-dark mb-1.5">Email address</label>
                  <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="name@example.com" className={`input-field ${errors.email ? 'border-cb-red' : ''}`} />
                  {errors.email && <p className="text-xs text-cb-red mt-1">{errors.email}</p>}
                </div>
                <button type="button" onClick={next} className="w-full bg-cb-blue hover:bg-cb-blue-dark text-white font-semibold py-4 rounded-xl text-sm transition-all">Continue</button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4 animate-fade-in">
                <div>
                  <label className="block text-sm font-medium text-cb-dark mb-1.5">Password</label>
                  <div className="relative">
                    <input type={showPw ? 'text' : 'password'} value={form.password} onChange={e => set('password', e.target.value)} placeholder="Create a strong password" className={`input-field pr-12 ${errors.password ? 'border-cb-red' : ''}`} />
                    <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-cb-gray hover:text-cb-dark">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={showPw ? "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" : "M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"} />
                      </svg>
                    </button>
                  </div>
                  <PwStrength password={form.password} />
                  {errors.password && <p className="text-xs text-cb-red mt-1">{errors.password}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-cb-dark mb-1.5">Confirm password</label>
                  <input type="password" value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)} placeholder="Repeat your password" className={`input-field ${errors.confirmPassword ? 'border-cb-red' : ''}`} />
                  {errors.confirmPassword && <p className="text-xs text-cb-red mt-1">{errors.confirmPassword}</p>}
                </div>

                <div className="space-y-3 pt-1">
                  {[
                    { key: 'agreeTerms', label: <>I agree to the demo app <Link to="#" className="text-cb-blue">User Agreement</Link> and <Link to="#" className="text-cb-blue">Privacy Policy</Link></> },
                    { key: 'agreeAge', label: 'I am 18 years of age or older' },
                  ].map(({ key, label }) => (
                    <label key={key} className="flex items-start gap-3 cursor-pointer group">
                      <div className="relative mt-0.5">
                        <input type="checkbox" checked={form[key]} onChange={e => set(key, e.target.checked)} className="sr-only" />
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${form[key] ? 'bg-cb-blue border-cb-blue' : errors[key] ? 'border-cb-red' : 'border-gray-300 group-hover:border-cb-blue'}`}>
                          {form[key] && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                        </div>
                      </div>
                      <span className="text-xs text-cb-gray leading-relaxed">{label}</span>
                    </label>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setStep(1)} className="flex-1 border border-cb-border text-cb-dark font-semibold py-4 rounded-xl text-sm hover:bg-cb-gray-light transition-all">Back</button>
                  <button type="submit" disabled={loading} className="flex-1 bg-cb-blue hover:bg-cb-blue-dark text-white font-semibold py-4 rounded-xl text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                    {loading && <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>}
                    {loading ? 'Creating...' : 'Create account'}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}
