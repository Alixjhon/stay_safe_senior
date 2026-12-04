import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, BookOpen, ChevronRight, Heart, LogOut, ShieldCheck, UserRound } from 'lucide-react'
import Photo from '../components/Photo'
import { images, person } from '../data/mock'

export default function Settings() {
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState(true)
  const [fallAlerts, setFallAlerts] = useState(true)

  return (
    <>
      <header className="top settings-heading">
        <div>
          <p className="settings-eyebrow">STAYSAFE SENIOR</p>
          <h1>Settings</h1>
          <p className="muted">Make care feel right for your family.</p>
        </div>
      </header>

      <section className="settings-profile card">
        <Photo src={images.portrait} alt={person.name} className="avatar" />
        <div className="settings-profile__details">
          <h3>{person.name}</h3>
          <p className="muted">Care recipient</p>
          <span className="settings-profile__status"><i /> Profile protected</span>
        </div>
        <span className="settings-profile__arrow"><ChevronRight size={18} /></span>
      </section>

      <section>
        <div className="settings-section__heading">
          <div><h2>Preferences</h2><p className="muted">Choose what matters most.</p></div>
          <span className="settings-section__mark"><Heart size={17} /></span>
        </div>
        <div className="settings-card card">
          <div className="settings-row">
            <span className="settings-row__icon"><Bell size={18} /></span>
            <div className="settings-row__text"><strong>Notifications</strong><p>Care alerts and updates</p></div>
            <button
              type="button"
              role="switch"
              aria-checked={notifications}
              aria-label="Notifications"
              className={`toggle${notifications ? ' is-on' : ''}`}
              onClick={() => setNotifications((value) => !value)}
            ><span /></button>
          </div>
          <div className="settings-row">
            <span className="settings-row__icon"><ShieldCheck size={18} /></span>
            <div className="settings-row__text"><strong>Fall alerts</strong><p>Notify caregivers about possible falls</p></div>
            <button
              type="button"
              role="switch"
              aria-checked={fallAlerts}
              aria-label="Fall alerts"
              className={`toggle${fallAlerts ? ' is-on' : ''}`}
              onClick={() => setFallAlerts((value) => !value)}
            ><span /></button>
          </div>
        </div>
      </section>

      <section>
        <div className="settings-section__heading">
          <div><h2>Account</h2><p className="muted">Your care information.</p></div>
        </div>
        <button type="button" className="settings-card card settings-card--button" onClick={() => navigate('/guide')}>
          <span className="settings-row__icon"><BookOpen size={18} /></span>
          <div className="settings-row__text"><strong>How to use the app</strong><p>A quick guide to the main features</p></div>
          <ChevronRight size={20} className="muted" />
        </button>
        <button type="button" className="settings-card card settings-card--button">
          <span className="settings-row__icon"><UserRound size={18} /></span>
          <div className="settings-row__text"><strong>Care profile</strong><p>Personal and emergency information</p></div>
          <ChevronRight size={20} className="muted" />
        </button>
        <button type="button" className="settings-card card settings-card--button settings-logout" onClick={() => navigate('/login', { replace: true })}>
          <span className="settings-row__icon"><LogOut size={18} /></span>
          <div className="settings-row__text"><strong>Log out</strong><p>Sign out of your account</p></div>
          <ChevronRight size={20} className="muted" />
        </button>
      </section>
    </>
  )
}
