import { FormEvent, useState } from 'react'
import { ArrowLeft, Check, Pencil, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getElderProfile, saveElderProfile, type ElderProfile } from '../data/elderProfile'

type ElderProfileDraft = Omit<ElderProfile, 'age'> & { age: string }

function toDraft(profile: ElderProfile): ElderProfileDraft {
  return { ...profile, age: String(profile.age) }
}

function displayValue(value: string) {
  return value.trim() || 'Not provided'
}

function formatBirthDate(value: string) {
  return value
    ? new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(new Date(`${value}T00:00:00`))
    : 'Not provided'
}

export default function ElderProfilePage() {
  const [profile, setProfile] = useState(getElderProfile)
  const [draft, setDraft] = useState(() => toDraft(profile))
  const [isEditing, setIsEditing] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  function update(field: keyof ElderProfileDraft, value: string) {
    setDraft(current => ({ ...current, [field]: value }))
    setError('')
    setNotice('')
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const age = Number(draft.age)
    if (!draft.name.trim()) {
      setError('Please enter their full name.')
      return
    }
    if (!Number.isInteger(age) || age < 1 || age > 130) {
      setError('Enter an age between 1 and 130.')
      return
    }

    const nextProfile = { ...draft, name: draft.name.trim(), age }
    saveElderProfile(nextProfile)
    setProfile(nextProfile)
    setDraft(toDraft(nextProfile))
    setIsEditing(false)
    setNotice('Profile details saved.')
    setError('')
  }

  function cancelEdit() {
    setDraft(toDraft(profile))
    setIsEditing(false)
    setError('')
    setNotice('')
  }

  const initials = profile.name.split(' ').map(part => part[0]).slice(0, 2).join('')

  return (
    <div className="elder-profile-page">
      <header className="elder-profile-heading">
        <Link className="elder-profile-back" to="/home"><ArrowLeft size={17} /> Home</Link>
        <p className="elder-profile-eyebrow">CARE RECIPIENT</p>
        <div className="elder-profile-heading__row">
          <div className="elder-profile-avatar" aria-hidden="true">{initials}</div>
          <div>
            <h1>{profile.name}</h1>
            <p>Personal and care information</p>
          </div>
          {!isEditing && (
            <button className="elder-profile-edit" type="button" onClick={() => { setDraft(toDraft(profile)); setIsEditing(true); setNotice('') }}>
              <Pencil size={15} /> Edit
            </button>
          )}
        </div>
      </header>

      {notice && <p className="elder-profile-notice" role="status"><Check size={16} /> {notice}</p>}

      {isEditing ? (
        <form className="elder-profile-form" onSubmit={save} noValidate>
          <label className="field">
            <span>Full name</span>
            <input value={draft.name} onChange={event => update('name', event.target.value)} aria-invalid={Boolean(error && !draft.name.trim())} />
          </label>
          <div className="elder-profile-form__row">
            <label className="field">
              <span>Age</span>
              <input type="number" min="1" max="130" step="1" value={draft.age} onChange={event => update('age', event.target.value)} aria-invalid={Boolean(error && (!Number.isInteger(Number(draft.age)) || Number(draft.age) < 1 || Number(draft.age) > 130))} />
            </label>
            <label className="field">
              <span>Date of birth</span>
              <input type="date" value={draft.birthDate} onChange={event => update('birthDate', event.target.value)} />
            </label>
          </div>
          <label className="field">
            <span>Phone number</span>
            <input type="tel" value={draft.phone} onChange={event => update('phone', event.target.value)} placeholder="Add a phone number" />
          </label>
          <label className="field">
            <span>Home address</span>
            <input value={draft.address} onChange={event => update('address', event.target.value)} placeholder="Add a home address" />
          </label>
          <label className="field">
            <span>Primary emergency contact</span>
            <input value={draft.emergencyContact} onChange={event => update('emergencyContact', event.target.value)} placeholder="Name and phone number" />
          </label>
          <label className="field">
            <span>Care needs</span>
            <input value={draft.careNeeds} onChange={event => update('careNeeds', event.target.value)} placeholder="Add care needs" />
          </label>
          <label className="field">
            <span>Room</span>
            <input value={draft.room} onChange={event => update('room', event.target.value)} placeholder="Add room" />
          </label>
          {error && <p className="elder-profile-error" role="alert">{error}</p>}
          <div className="elder-profile-actions">
            <button className="btn btn--ghost" type="button" onClick={cancelEdit}><X size={16} /> Cancel</button>
            <button className="btn btn--primary" type="submit"><Check size={16} /> Save changes</button>
          </div>
        </form>
      ) : (
        <section className="elder-profile-details" aria-label="Elderly profile details">
          <h2>Personal details</h2>
          <dl>
            <div><dt>Age</dt><dd>{profile.age} years</dd></div>
            <div><dt>Date of birth</dt><dd>{formatBirthDate(profile.birthDate)}</dd></div>
            <div><dt>Phone number</dt><dd>{displayValue(profile.phone)}</dd></div>
            <div><dt>Home address</dt><dd>{displayValue(profile.address)}</dd></div>
            <div><dt>Emergency contact</dt><dd>{displayValue(profile.emergencyContact)}</dd></div>
          </dl>
          <h2>Care details</h2>
          <dl>
            <div><dt>Care needs</dt><dd>{displayValue(profile.careNeeds)}</dd></div>
            <div><dt>Room</dt><dd>{displayValue(profile.room)}</dd></div>
          </dl>
        </section>
      )}
    </div>
  )
}
