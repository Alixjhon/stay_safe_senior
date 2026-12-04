import { FormEvent, PointerEvent as ReactPointerEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Activity, ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronRight, CircleHelp, Heart, HeartPulse, Home, MapPin, Shield, ShieldCheck, Watch, Wifi, Camera, Plus, X } from 'lucide-react'
import BrandMark from '../components/BrandMark'

const stepTitles = ['Welcome', 'Elderly profile', 'Safety bracelet', 'Safety camera', 'Hazardous zones', 'All set']

type ProfileValues = { name: string; birthDate: string; phone: string; address: string; contact: string }
type MapPoint = { x: number; y: number }
type DrawnZone = { name: string; points: MapPoint[] }

export default function Onboarding() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [profile, setProfile] = useState<ProfileValues>({ name: '', birthDate: '', phone: '', address: '', contact: '' })
  const [profileError, setProfileError] = useState('')
  const [zones, setZones] = useState<string[]>(['Kitchen'])
  const [drawnZones, setDrawnZones] = useState<DrawnZone[]>([])
  const [newZone, setNewZone] = useState('')

  function continueStep(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault()
    if (step === 1 && !profile.name.trim()) {
      setProfileError('Please enter the person’s name to continue.')
      return
    }
    setProfileError('')
    setStep(current => Math.min(current + 1, stepTitles.length - 1))
  }

  function addZone(value: string) {
    const zone = value.trim()
    if (zone && !zones.some(existing => existing.toLowerCase() === zone.toLowerCase())) {
      setZones(current => [...current, zone])
    }
  }

  function removeZone(value: string) {
    setZones(current => current.filter(zone => zone !== value))
    setDrawnZones(current => current.filter(zone => zone.name !== value))
  }

  function updateProfile(field: keyof ProfileValues, value: string) {
    setProfile(current => ({ ...current, [field]: value }))
    if (field === 'name' && value.trim()) setProfileError('')
  }

  return (
    <main className="onboarding-page">
      <header className="onboarding-header">
        <Link className="brand brand--dark" to="/login"><BrandMark /><span>staysafe<span className="brand__light"> senior</span></span></Link>
        <span className="onboarding-secure"><ShieldCheck size={15} /> Private & secure</span>
      </header>

      <div className="onboarding-layout">
        <aside className="onboarding-rail">
          <span className="auth-eyebrow">YOUR SETUP</span>
          <h1>Let’s make home<br />feel a little safer.</h1>
          <p>A few thoughtful steps to personalize your care setup. You can always make changes later.</p>
          <ol className="step-list">
            {stepTitles.map((title, index) => (
              <li key={title} className={`${index === step ? 'is-current' : ''}${index < step ? ' is-complete' : ''}`}>
                <span className="step-list__number">{index < step ? <Check size={15} /> : `0${index + 1}`}</span>
                <span>{title}</span>
                {index === step && <ChevronRight className="step-list__arrow" size={16} />}
              </li>
            ))}
          </ol>
          <div className="rail-help"><CircleHelp size={17} /><span>Need a hand? <strong>We’re here to help.</strong></span></div>
          <div className="rail-decoration" aria-hidden="true"><span /><span /><span /></div>
        </aside>

        <section className="onboarding-main" aria-live="polite">
          <div className="mobile-step-heading">
            <span>STEP {String(step + 1).padStart(2, '0')} <i>/ 06</i></span>
            <div className="progress-track" aria-label={`Step ${step + 1} of ${stepTitles.length}`}>
              {stepTitles.map((title, index) => <span key={title} className={index <= step ? 'is-filled' : ''} />)}
            </div>
          </div>
          <div className="onboarding-card" key={step}>
            {step === 0 && <WelcomeStep />}
            {step === 1 && <ProfileStep profile={profile} error={profileError} onUpdate={updateProfile} onSubmit={continueStep} />}
            {step === 2 && <DeviceStep kind="bracelet" onContinue={() => continueStep()} />}
            {step === 3 && <DeviceStep kind="camera" onContinue={() => continueStep()} />}
            {step === 4 && <ZonesStep zones={zones} drawnZones={drawnZones} onSaveDrawnZone={zone => { setDrawnZones(current => [...current, zone]); addZone(zone.name) }} newZone={newZone} onNewZone={setNewZone} onAddZone={addZone} onRemoveZone={removeZone} />}
            {step === 5 && <CompleteStep name={profile.name} />}
            <div className="onboarding-actions">
              {step > 0 && step < 5
                ? <button className="setup-back" type="button" onClick={() => setStep(current => current - 1)}><ArrowLeft size={17} /> Back</button>
                : step === 0 ? <Link className="setup-back" to="/login"><ArrowLeft size={17} /> Sign out</Link>
                  : <button className="setup-back" type="button" onClick={() => navigate('/home')}>Skip</button>}
              {step < 5 && (
                <button className="setup-continue" type={step === 1 ? 'submit' : 'button'} form={step === 1 ? 'profile-form' : undefined} onClick={step !== 1 ? () => continueStep() : undefined}>
                  {step === 0 ? 'Let’s get started' : step === 4 ? 'Finish setup' : 'Continue'} <ArrowRight size={17} />
                </button>
              )}
              {step === 5 && <button className="setup-continue" type="button" onClick={() => navigate('/guide')}>How to use the app <ArrowRight size={17} /></button>}
            </div>
          </div>
          <p className="onboarding-footnote"><Shield size={14} /> Your care setup is private and can be updated anytime.</p>
        </section>
      </div>
    </main>
  )
}

function WelcomeStep() {
  return (
    <div className="setup-content setup-welcome">
      <span className="setup-kicker">A SAFER HOME STARTS HERE</span>
      <div className="welcome-illustration" aria-hidden="true">
        <span className="welcome-illustration__sun" />
        <span className="welcome-illustration__arc welcome-illustration__arc--one" />
        <span className="welcome-illustration__arc welcome-illustration__arc--two" />
        <span className="welcome-illustration__home"><Home size={54} strokeWidth={1.25} /><HeartPulse size={19} /></span>
        <span className="welcome-illustration__plant welcome-illustration__plant--one">✳</span>
        <span className="welcome-illustration__plant welcome-illustration__plant--two">✳</span>
        <span className="welcome-illustration__ground" />
        <span className="welcome-illustration__caption"><Heart size={13} fill="currentColor" /> A safer place to call home</span>
      </div>
      <h2>Care that brings<br />everyone closer.</h2>
      <p>We’ll help you set up a thoughtful safety plan for someone you care about. It only takes a few minutes, and you’re in control at every step.</p>
      <div className="welcome-points">
        <div><span><Heart size={16} /></span><p><strong>Personal to them</strong><small>Tell us a little about who you’re caring for.</small></p></div>
        <div><span><ShieldCheck size={16} /></span><p><strong>Safety, made simple</strong><small>Connect devices and highlight areas to watch.</small></p></div>
        <div><span><Activity size={16} /></span><p><strong>Adjust whenever you need</strong><small>Your setup can grow and change over time.</small></p></div>
      </div>
    </div>
  )
}

function ProfileStep({ profile, error, onUpdate, onSubmit }: {
  profile: ProfileValues
  error: string
  onUpdate: (field: keyof ProfileValues, value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}) {
  return (
    <div className="setup-content">
      <div className="setup-icon"><Heart size={23} /></div>
      <span className="setup-kicker">STEP 02 · A LITTLE ABOUT THEM</span>
      <h2>Create their profile</h2>
      <p>This helps us make the care experience feel personal. You can add or update these details later.</p>
      <form className="setup-form" id="profile-form" onSubmit={onSubmit} noValidate>
        <label className="field"><span>Full name <b>Required</b></span><input value={profile.name} onChange={event => onUpdate('name', event.target.value)} placeholder="e.g. Margaret Wilson" aria-invalid={Boolean(error)} />{error && <small className="field__error">{error}</small>}</label>
        <div className="setup-form__row">
          <label className="field"><span>Date of birth <i>Optional</i></span><input type="date" value={profile.birthDate} onChange={event => onUpdate('birthDate', event.target.value)} /></label>
          <label className="field"><span>Phone number <i>Optional</i></span><input type="tel" value={profile.phone} onChange={event => onUpdate('phone', event.target.value)} placeholder="(555) 000-0000" /></label>
        </div>
        <label className="field"><span>Home address <i>Optional</i></span><span className="input-with-icon"><MapPin size={16} /><input value={profile.address} onChange={event => onUpdate('address', event.target.value)} placeholder="Street address, city" /></span></label>
        <label className="field"><span>Primary emergency contact <i>Optional</i></span><span className="input-with-icon"><Heart size={16} /><input value={profile.contact} onChange={event => onUpdate('contact', event.target.value)} placeholder="Name and phone number" /></span></label>
      </form>
    </div>
  )
}

function DeviceStep({ kind, onContinue }: { kind: 'bracelet' | 'camera'; onContinue: () => void }) {
  const [connected, setConnected] = useState(false)
  const isBracelet = kind === 'bracelet'
  const DeviceIcon = isBracelet ? Watch : Camera
  return (
    <div className="setup-content">
      <div className={`setup-icon ${isBracelet ? 'setup-icon--bracelet' : 'setup-icon--camera'}`}><DeviceIcon size={23} /></div>
      <span className="setup-kicker">STEP 0{isBracelet ? '3' : '4'} · {isBracelet ? 'PERSONAL SAFETY' : 'A LITTLE EXTRA PEACE OF MIND'}</span>
      <h2>{isBracelet ? 'Register their bracelet' : 'Connect a safety camera'}</h2>
      <p>{isBracelet ? 'The wearable bracelet can help them ask for support when they need it. Follow the simple steps to pair a sample device.' : 'An AI-assisted camera can help notice unusual activity in shared areas. Choose a room to add a sample camera.'}</p>
      <div className="device-setup-card">
        <div className="device-setup-card__top">
          <div className="device-setup-card__icon"><DeviceIcon size={23} /></div>
          <div className="device-setup-card__name"><strong>{isBracelet ? 'StaySafe Care Bracelet' : 'StaySafe Home Camera'}</strong><span>{isBracelet ? 'Model SS-W2 · Wearable' : 'Model SS-C1 · AI assisted'}</span></div>
          <span className={`device-state ${connected ? 'device-state--connected' : ''}`}><i />{connected ? 'Connected' : 'Ready to pair'}</span>
        </div>
        <div className="device-setup-card__divider" />
        <div className="device-setup-card__details">
          <span><Wifi size={15} /> {connected ? 'Connection is stable' : 'Bluetooth · 2.4 GHz Wi-Fi'}</span>
          <span><Activity size={15} /> {connected ? 'Battery 100% · Signal strong' : 'Sample device · No real connection'}</span>
        </div>
        <button className={`pair-button ${connected ? 'pair-button--connected' : ''}`} type="button" onClick={() => setConnected(current => !current)}>
          {connected ? <><CheckCircle2 size={17} /> Connected for this demo</> : <><Wifi size={17} /> Find and pair device</>}
        </button>
      </div>
      <div className="setup-tip"><ShieldCheck size={17} /><p><strong>Your privacy comes first.</strong> {isBracelet ? 'Only selected caregivers can view shared device status.' : 'Camera setup is for shared spaces. Private areas should always stay private.'}</p></div>
      <button className="skip-device" type="button" onClick={onContinue}>I’ll do this later <ChevronRight size={15} /></button>
    </div>
  )
}

function ZonesStep({ zones, drawnZones, onSaveDrawnZone, newZone, onNewZone, onAddZone, onRemoveZone }: {
  zones: string[]
  drawnZones: DrawnZone[]
  onSaveDrawnZone: (zone: DrawnZone) => void
  newZone: string
  onNewZone: (value: string) => void
  onAddZone: (value: string) => void
  onRemoveZone: (zone: string) => void
}) {
  const suggestions = ['Bathroom', 'Stairs', 'Front door', 'Garage']
  const [isDrawing, setIsDrawing] = useState(false)
  const [points, setPoints] = useState<MapPoint[]>([])
  const [areaName, setAreaName] = useState('')
  const [drawError, setDrawError] = useState('')

  function addPoint(event: ReactPointerEvent<SVGSVGElement>) {
    if (!isDrawing) return
    event.preventDefault()
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 360
    const y = ((event.clientY - bounds.top) / bounds.height) * 236
    setPoints(current => [...current, { x: Math.round(x), y: Math.round(y) }])
    setDrawError('')
  }

  function saveDrawing() {
    if (points.length < 3) {
      setDrawError('Tap at least 3 points to outline an area.')
      return
    }
    const name = areaName.trim()
    if (!name) {
      setDrawError('Give this area a name before saving.')
      return
    }
    if (drawnZones.some(zone => zone.name.toLowerCase() === name.toLowerCase())) {
      setDrawError('A drawn area already uses that name.')
      return
    }
    onSaveDrawnZone({ name, points })
    setPoints([])
    setAreaName('')
    setIsDrawing(false)
    setDrawError('')
  }

  function submitZone(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (newZone.trim()) {
      onAddZone(newZone)
      onNewZone('')
    }
  }
  return (
    <div className="setup-content">
      <div className="setup-icon setup-icon--zones"><MapPin size={23} /></div>
      <span className="setup-kicker">STEP 05 · THOUGHTFUL PREVENTION</span>
      <h2>Draw a place to watch</h2>
      <p>Mark a specific spot on this sample floor plan. Tap around its edges to draw a boundary—like a stove, staircase, or doorway.</p>
      <div className="zones-panel">
        <div className="zones-panel__heading"><div><strong>Sample home floor plan</strong><small>{isDrawing ? 'Tap 3 or more points around the place' : 'A demo layout for drawing safety areas'}</small></div><span>{drawnZones.length} drawn</span></div>
        <div className={`floorplan-wrap${isDrawing ? ' is-drawing' : ''}`}>
          <svg className="floorplan" viewBox="0 0 360 236" role="application" aria-label={isDrawing ? 'Tap points on the floor plan to draw a hazardous area' : 'Sample home floor plan'} onPointerDown={addPoint}>
            <rect x="7" y="9" width="346" height="218" rx="8" className="floorplan__outer" />
            <rect x="15" y="17" width="126" height="96" rx="3" className="floorplan__room floorplan__room--kitchen" />
            <rect x="149" y="17" width="196" height="96" rx="3" className="floorplan__room floorplan__room--living" />
            <rect x="15" y="121" width="126" height="98" rx="3" className="floorplan__room floorplan__room--bedroom" />
            <rect x="149" y="121" width="80" height="98" rx="3" className="floorplan__room floorplan__room--bath" />
            <rect x="237" y="121" width="108" height="98" rx="3" className="floorplan__room floorplan__room--hall" />
            <g className="floorplan__furniture">
              <rect x="24" y="27" width="37" height="15" rx="2" />
              <rect x="24" y="47" width="37" height="15" rx="2" />
              <circle cx="78" cy="48" r="13" />
              <circle cx="78" cy="48" r="3" />
              <rect x="108" y="28" width="23" height="27" rx="2" />
              <rect x="171" y="37" width="47" height="30" rx="7" />
              <rect x="222" y="37" width="29" height="30" rx="7" />
              <rect x="269" y="38" width="55" height="37" rx="4" />
              <line x1="269" y1="50" x2="324" y2="50" />
              <rect x="26" y="148" width="66" height="48" rx="5" />
              <line x1="26" y1="160" x2="92" y2="160" />
              <rect x="159" y="136" width="59" height="38" rx="8" />
              <circle cx="175" cy="193" r="7" />
              <circle cx="202" cy="193" r="7" />
              <rect x="256" y="146" width="55" height="15" rx="3" />
              <line x1="266" y1="161" x2="266" y2="185" />
              <line x1="301" y1="161" x2="301" y2="185" />
            </g>
            <g className="floorplan__labels">
              <text x="24" y="105">KITCHEN</text>
              <text x="158" y="105">LIVING ROOM</text>
              <text x="24" y="211">BEDROOM</text>
              <text x="158" y="211">BATH</text>
              <text x="246" y="211">ENTRY</text>
            </g>
            <g className="floorplan__windows">
              <line x1="82" y1="9" x2="121" y2="9" />
              <line x1="282" y1="9" x2="320" y2="9" />
              <line x1="7" y1="158" x2="7" y2="190" />
            </g>
            {drawnZones.map((zone, index) => (
              <g className="floorplan__saved" key={`${zone.name}-${index}`}>
                <polygon points={zone.points.map(point => `${point.x},${point.y}`).join(' ')} />
                <text x={zone.points[0]?.x + 5} y={zone.points[0]?.y - 5}>{zone.name}</text>
              </g>
            ))}
            {points.length > 2 && <polygon className="floorplan__preview" points={points.map(point => `${point.x},${point.y}`).join(' ')} />}
            {points.length > 1 && <polyline className="floorplan__draft" points={points.map(point => `${point.x},${point.y}`).join(' ')} />}
            {points.map((point, index) => <circle key={`${point.x}-${point.y}-${index}`} className="floorplan__point" cx={point.x} cy={point.y} r="4" />)}
          </svg>
          {!isDrawing && drawnZones.length === 0 && <span className="floorplan-hint"><MapPin size={13} /> Your outline appears here</span>}
        </div>
        <div className="floorplan-actions">
          <input className="floorplan-name" value={areaName} onChange={event => { setAreaName(event.target.value); setDrawError('') }} placeholder="Name this place (e.g. Stove)" aria-label="Name the place to draw" />
          {!isDrawing && <button type="button" className="floorplan-action floorplan-action--draw" onClick={() => { setIsDrawing(true); setPoints([]); setDrawError('') }}><MapPin size={15} /> Draw an area</button>}
        </div>
        {isDrawing && (
          <div className="drawing-tools">
            <span className="drawing-tools__count">{points.length} {points.length === 1 ? 'point' : 'points'} <i>·</i> tap to outline</span>
            <div>
              <button type="button" onClick={() => setPoints(current => current.slice(0, -1))} disabled={points.length === 0}>Undo</button>
              <button type="button" onClick={() => { setPoints([]); setDrawError('') }} disabled={points.length === 0}>Clear</button>
              <button className="drawing-tools__finish" type="button" onClick={saveDrawing}><Check size={14} /> Finish area</button>
            </div>
          </div>
        )}
        {drawError && <p className="field__error floorplan-error" role="alert">{drawError}</p>}
        {drawnZones.length > 0 && (
          <div className="drawn-zone-list" aria-label="Drawn safety areas">
            {drawnZones.map(zone => <span className="drawn-zone" key={zone.name}><MapPin size={13} />{zone.name}<button type="button" onClick={() => onRemoveZone(zone.name)} aria-label={`Remove drawn area ${zone.name}`}><X size={13} /></button></span>)}
          </div>
        )}
        <div className="zone-divider"><span>OR ADD A GENERAL AREA</span></div>
        <div className="zone-tags">
          {zones.filter(zone => !drawnZones.some(drawn => drawn.name === zone)).map(zone => <span className="zone-tag" key={zone}>{zone}<button type="button" onClick={() => onRemoveZone(zone)} aria-label={`Remove ${zone}`}><X size={13} /></button></span>)}
          {suggestions.filter(zone => !zones.includes(zone)).map(zone => <button className="zone-suggestion" type="button" key={zone} onClick={() => onAddZone(zone)}>{zone}<Plus size={14} /></button>)}
        </div>
        <form className="zone-add" id="zones-form" onSubmit={submitZone}>
          <input value={newZone} onChange={event => onNewZone(event.target.value)} placeholder="Add another general area…" aria-label="Add another general area" />
          <button type="submit" aria-label="Add area"><Plus size={17} /></button>
        </form>
      </div>
      <div className="setup-tip"><CircleHelp size={17} /><p><strong>Draw around the edge.</strong> Tap at least 3 points on the map, then choose Finish area to close the shape. This sample plan doesn’t connect to a real camera.</p></div>
    </div>
  )
}

function CompleteStep({ name }: { name: string }) {
  return (
    <div className="setup-content setup-complete">
      <div className="complete-mark"><Check size={30} /></div>
      <span className="setup-kicker">YOUR SETUP IS READY</span>
      <h2>You’re off to a<br />lovely start{name ? `, ${name.split(' ')[0]}` : ''}.</h2>
      <p>Your StaySafe care plan has been set up for this demo. You can return anytime to adjust these details or connect devices.</p>
      <div className="complete-summary">
        <div><span><Heart size={16} /></span><strong>Personal care profile</strong><CheckCircle2 size={17} /></div>
        <div><span><Watch size={16} /></span><strong>Bracelet setup</strong><CheckCircle2 size={17} /></div>
        <div><span><Home size={16} /></span><strong>Home safety plan</strong><CheckCircle2 size={17} /></div>
      </div>
    </div>
  )
}
