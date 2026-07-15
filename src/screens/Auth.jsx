import { useState } from 'react'
import { useSignIn, useSignUp } from '@clerk/clerk-react'

export default function Auth({ onAuth }) {
  const [mode, setMode] = useState('login') // 'login' | 'signup' | 'forgot'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const { signIn, setActive: setSignInActive } = useSignIn()
  const { signUp, setActive: setSignUpActive } = useSignUp()

  const handleSubmit = async () => {
    setError('')
    setSuccess('')
    if (!email || (!password && mode !== 'forgot')) { setError('Please fill in all fields.'); return }
    setLoading(true)

    try {
      if (mode === 'signup') {
        if (!name.trim()) { setError('Please enter your name.'); setLoading(false); return }
        const result = await signUp.create({ emailAddress: email, password, firstName: name })
        await signUp.prepareEmailAddressVerification({ strategy: 'email_code' })
        setSuccess('Check your email for a verification code, then sign in.')
        setMode('login')
      } else if (mode === 'login') {
        const result = await signIn.create({ identifier: email, password })
        if (result.status === 'complete') {
          await setSignInActive({ session: result.createdSessionId })
          onAuth(result)
        } else {
          setError('Sign in incomplete. Please try again.')
        }
      }
    } catch (err) {
      setError(err.errors?.[0]?.longMessage || err.message || 'Something went wrong.')
    }
    setLoading(false)
  }

  const handleForgot = async () => {
    if (!email) { setError('Enter your email first.'); return }
    setLoading(true)
    try {
      await signIn.create({ strategy: 'reset_password_email_code', identifier: email })
      setSuccess('Password reset email sent!')
    } catch (err) {
      setError(err.errors?.[0]?.longMessage || err.message || 'Could not send reset email.')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#0a0f0a] flex flex-col items-center justify-between px-7 py-14">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#52B788] to-[#2d6a4f] flex items-center justify-center shadow-lg shadow-[#52B788]/20">
          <span className="text-black font-bold text-sm">S</span>
        </div>
        <span className="text-[#52B788] font-semibold tracking-widest text-sm uppercase">Sage</span>
      </div>

      {/* Form */}
      <div className="w-full max-w-xs">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            {mode === 'login' ? 'Welcome back.' : mode === 'signup' ? 'Create account.' : 'Reset password.'}
          </h1>
          <p className="text-[#3a5a3a] text-sm">
            {mode === 'login' ? 'Your data syncs across all your devices.' :
             mode === 'signup' ? 'All your data, everywhere you go.' :
             "We'll send you a reset link."}
          </p>
        </div>

        <div className="space-y-3">
          {mode === 'signup' && (
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Your name"
              className="w-full bg-[#111a11] border border-[#1e3a1e] focus:border-[#52B788]/50 rounded-2xl px-4 py-3.5 text-white placeholder-[#2a4a2a] focus:outline-none transition-colors text-sm"
            />
          )}
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full bg-[#111a11] border border-[#1e3a1e] focus:border-[#52B788]/50 rounded-2xl px-4 py-3.5 text-white placeholder-[#2a4a2a] focus:outline-none transition-colors text-sm"
          />
          {mode !== 'forgot' && (
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              placeholder="Password"
              className="w-full bg-[#111a11] border border-[#1e3a1e] focus:border-[#52B788]/50 rounded-2xl px-4 py-3.5 text-white placeholder-[#2a4a2a] focus:outline-none transition-colors text-sm"
            />
          )}
        </div>

        {error && (
          <div className="mt-3 px-4 py-2.5 bg-[#3a1a1a] border border-[#5a2a2a] rounded-xl">
            <p className="text-[#f08080] text-xs">{error}</p>
          </div>
        )}
        {success && (
          <div className="mt-3 px-4 py-2.5 bg-[#0d2018] border border-[#1a4028] rounded-xl">
            <p className="text-[#52B788] text-xs">{success}</p>
          </div>
        )}

        <button
          onClick={mode === 'forgot' ? handleForgot : handleSubmit}
          disabled={loading}
          className="w-full mt-4 bg-[#52B788] hover:bg-[#3da070] disabled:opacity-50 text-black font-semibold py-4 rounded-2xl transition-all active:scale-95 shadow-lg shadow-[#52B788]/20"
        >
          {loading ? '...' : mode === 'login' ? 'Sign in' : mode === 'signup' ? 'Create account' : 'Send reset link'}
        </button>

        {mode === 'login' && (
          <button onClick={() => { setMode('forgot'); setError('') }}
            className="w-full mt-2 text-[#2a4a2a] text-xs py-2 hover:text-[#3a6a3a] transition-colors">
            Forgot password?
          </button>
        )}

        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-[#1e3a1e]" />
          <span className="text-[#1e3a1e] text-xs">or</span>
          <div className="flex-1 h-px bg-[#1e3a1e]" />
        </div>

        <button
          onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); setSuccess('') }}
          className="w-full border border-[#1e3a1e] hover:border-[#52B788]/30 text-[#6a9a6a] hover:text-[#52B788] font-medium py-3.5 rounded-2xl transition-all text-sm"
        >
          {mode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
        </button>
      </div>

      <div className="flex gap-6">
        {['🔒 Encrypted', '☁️ Cross-device', '🌿 Private'].map(s => (
          <p key={s} className="text-[#2a4a2a] text-[10px]">{s}</p>
        ))}
      </div>
    </div>
  )
}
