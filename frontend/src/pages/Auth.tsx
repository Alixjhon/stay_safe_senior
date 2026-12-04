import { FormEvent, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, Heart, HeartPulse, Home, ShieldCheck, Sparkles } from 'lucide-react'
import BrandMark from '../components/BrandMark'
import { GUIDE_HIDDEN_STORAGE_KEY } from '../data/guidePreference'

type AuthMode = 'login' | 'register' | 'forgot'
type FormValues = { name: string; email: string; password: string; confirmPassword: string }
type FormErrors = Partial<Record<keyof FormValues, string>>

const initialValues: FormValues = { name: '', email: '', password: '', confirmPassword: '' }

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default function Auth() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const mode: AuthMode = pathname === '/register' ? 'register' : pathname === '/forgot-password' ? 'forgot' : 'login'
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')

  const titles = {
    login: { eyebrow: 'WELCOME BACK', title: 'A little more peace of mind.', description: 'Sign in to continue caring for the people who matter most.' },
    register: { eyebrow: 'GET STARTED', title: 'Care starts with being there.', description: 'Create your account and build a safer, more supported home.' },
    forgot: { eyebrow: 'ACCOUNT RECOVERY', title: 'Let’s get you back in.', description: 'Enter the email address linked to your account and we’ll help you reset your password.' },
  }[mode]

  function update(field: keyof FormValues, value: string) {
    setValues(current => ({ ...current, [field]: value }))
    setErrors(current => ({ ...current, [field]: undefined }))
    setNotice('')
  }

  function validate(): FormErrors {
    const next: FormErrors = {}
    if (mode === 'register' && !values.name.trim()) next.name = 'Please enter your name.'
    if (!values.email.trim()) next.email = 'Please enter your email address.'
    else if (!isValidEmail(values.email)) next.email = 'Enter a valid email address.'
    if (mode !== 'forgot') {
      if (!values.password) next.password = 'Please enter your password.'
      else if (mode === 'register' && values.password.length < 8) next.password = 'Use at least 8 characters.'
    }
    if (mode === 'register' && values.password !== values.confirmPassword) {
      next.confirmPassword = 'The passwords don’t match.'
    }
    return next
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    if (mode === 'register') {
      navigate('/onboarding')
    } else if (mode === 'forgot') {
      setNotice('If an account exists for this email, password reset instructions are on their way.')
    } else {
      navigate(localStorage.getItem(GUIDE_HIDDEN_STORAGE_KEY) === 'true' ? '/home' : '/guide')
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-story" aria-label="StaySafe Senior">
        <div className="auth-story__top">
          <Link className="brand" to="/login"><BrandMark /><span>staysafe<span className="brand__light"> senior</span></span></Link>
          <span className="auth-story__trust"><ShieldCheck size={15} /> Care, with confidence</span>
        </div>
        <div className="auth-story__content">
          <span className="auth-story__eyebrow"><Sparkles size={14} /> MORE PEACE OF MIND, EVERY DAY</span>
          <h1>Because being there<br />means everything.</h1>
          <p>Thoughtful technology for safer, more connected care at home.</p>
        </div>
        <div className="care-note">
          <div className="care-note__icon"><Heart size={17} fill="currentColor" /></div>
          <div><strong>Care that feels close</strong><span>Stay connected to the moments that matter.</span></div>
          <span className="care-note__sparkle">✳</span>
        </div>
        <span className="auth-story__orb auth-story__orb--one" aria-hidden="true" />
        <span className="auth-story__orb auth-story__orb--two" aria-hidden="true" />
      </section>

      <section className="auth-panel">
        <div className="auth-panel__mobile-brand"><Link className="brand" to="/login"><BrandMark /><span>staysafe<span className="brand__light"> senior</span></span></Link></div>
        <div className="care-illustration" aria-label="Thoughtful care, right at home">
          <div className="care-illustration__copy">
            <span>A LITTLE CLOSER, EVERY DAY</span>
            <strong>Care feels better<br />when we’re connected.</strong>
            <small><i /> Thoughtfully here for you</small>
          </div>
          <div className="care-illustration__scene" aria-hidden="true">
            <span className="care-illustration__sun" />
            <span className="care-illustration__orbit care-illustration__orbit--one" />
            <span className="care-illustration__orbit care-illustration__orbit--two" />
            <span className="care-illustration__house"><Home size={34} strokeWidth={1.5} /><HeartPulse className="care-illustration__pulse" size={16} /></span>
            <span className="care-illustration__hill care-illustration__hill--back" />
            <span className="care-illustration__hill care-illustration__hill--front" />
            <span className="care-illustration__spark care-illustration__spark--one">✳</span>
            <span className="care-illustration__spark care-illustration__spark--two">✦</span>
          </div>
        </div>
        <div className="auth-card" key={mode}>
          <div className="auth-heading">
            <span className="auth-eyebrow">{titles.eyebrow}</span>
            <h2>{titles.title}</h2>
            <p>{titles.description}</p>
          </div>

          <form className="auth-form" onSubmit={submit} noValidate>
            {mode === 'register' && (
              <label className="field">
                <span>Your name</span>
                <input autoComplete="name" value={values.name} onChange={event => update('name', event.target.value)} placeholder="e.g. Alex Morgan" aria-invalid={Boolean(errors.name)} />
                {errors.name && <small className="field__error">{errors.name}</small>}
              </label>
            )}
            <label className="field">
              <span>Email address</span>
              <input type="email" autoComplete="email" value={values.email} onChange={event => update('email', event.target.value)} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} />
              {errors.email && <small className="field__error">{errors.email}</small>}
            </label>
            {mode !== 'forgot' && (
              <label className="field">
                <span>Password</span>
                <span className="field__password">
                  <input type={showPassword ? 'text' : 'password'} autoComplete={mode === 'register' ? 'new-password' : 'current-password'} value={values.password} onChange={event => update('password', event.target.value)} placeholder={mode === 'register' ? 'At least 8 characters' : 'Enter your password'} aria-invalid={Boolean(errors.password)} />
                  <button className="field__toggle" type="button" onClick={() => setShowPassword(current => !current)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                </span>
                {errors.password && <small className="field__error">{errors.password}</small>}
              </label>
            )}
            {mode === 'register' && (
              <label className="field">
                <span>Confirm password</span>
                <input type={showPassword ? 'text' : 'password'} autoComplete="new-password" value={values.confirmPassword} onChange={event => update('confirmPassword', event.target.value)} placeholder="Enter your password again" aria-invalid={Boolean(errors.confirmPassword)} />
                {errors.confirmPassword && <small className="field__error">{errors.confirmPassword}</small>}
              </label>
            )}
            {mode === 'login' && <div className="auth-options"><label className="remember"><input type="checkbox" /> <span>Remember me</span></label><Link to="/forgot-password">Forgot password?</Link></div>}
            {notice && <p className="form-notice" role="status">{notice}</p>}
            <button className="auth-submit" type="submit">
              {mode === 'login' ? 'Login' : mode === 'register' ? 'Create account' : 'Send reset instructions'}
              <ArrowRight size={17} />
            </button>
          </form>

          <p className="auth-switch">
            {mode === 'login' ? <>New to StaySafe? <Link to="/register">Create an account</Link></> :
              mode === 'register' ? <>Already have an account? <Link to="/login">Sign in</Link></> :
                <>Remembered your password? <Link to="/login">Back to sign in</Link></>}
          </p>
          <p className="auth-privacy"><ShieldCheck size={14} /> Your information stays private and secure.</p>
        </div>
        <p className="auth-copyright">© 2026 StaySafe Senior · Here for the moments that matter.</p>
      </section>
    </main>
  )
}
