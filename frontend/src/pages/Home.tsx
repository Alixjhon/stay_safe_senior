import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bell, ChevronRight, Expand, Heart, ScanLine } from 'lucide-react'
import Photo from '../components/Photo'
import { useLiveBpm } from '../hooks/useLiveBpm'
import { caregiver, images } from '../data/mock'
import { getElderProfile } from '../data/elderProfile'

export default function Home() {
  const [person] = useState(getElderProfile)
  const bpm = useLiveBpm()
  const currentBpm = bpm[bpm.length - 1]
  const initials = person.name.split(' ').map((part) => part[0]).slice(0, 2).join('')

  return (
    <div className="home-dashboard">
      <header className="home-greeting">
        <Photo src={images.portrait} alt="Caregiver profile" className="home-greeting__avatar" />
        <div className="home-greeting__text">
          <p>Good morning,</p>
          <strong>{caregiver.name}</strong>
        </div>
        <Link to="/alerts" className="home-notifications" aria-label="Notifications, 3 alerts">
          <Bell size={20} strokeWidth={1.8} />
          <i />
        </Link>
      </header>

      <div className="home-title">
        <h1>Care overview</h1>
        <span className="home-sample">Sample data</span>
      </div>

      <Link to="/elder-profile" className="elder-card" aria-label={`View and edit ${person.name}'s profile`}>
        <div className="elder-card__identity">
          <span className="elder-card__initials">{initials}</span>
          <div className="elder-card__name">
            <span className="elder-card__eyebrow">Elder profile</span>
            <h2>{person.name}</h2>
          </div>
          <ChevronRight className="elder-card__chevron" size={20} />
        </div>
        <div className="elder-card__details">
          <div><span>Age</span><strong>{person.age} years</strong></div>
          <div><span>Care needs</span><strong>{person.careNeeds}</strong></div>
          <div><span>Room</span><strong>{person.room}</strong></div>
        </div>
      </Link>

      <section className="home-health">
        <div className="home-section-heading">
          <h2>Health &amp; movement</h2>
          <span>Just updated</span>
        </div>
        <div className="health-cards">
          <article className="health-card health-card--heart">
            <div className="health-card__label"><Heart size={19} strokeWidth={1.8} /><span>Heart rate</span></div>
            <div className="health-card__reading">{currentBpm}<small>bpm</small></div>
            <span className="health-card__tag">Resting</span>
          </article>
          <article className="health-card health-card--motion">
            <div className="health-card__label"><ScanLine size={19} strokeWidth={1.8} /><span>Gyro status</span></div>
            <strong className="health-card__status">Stable</strong>
            <span className="health-card__note"><i /> No fall detected</span>
          </article>
        </div>
      </section>

      <section className="home-camera">
        <div className="home-section-heading">
          <h2>Camera</h2>
          <Link to="/camera" className="home-view-feed">View feed <ChevronRight size={17} /></Link>
        </div>
        <Link to="/camera" className="camera-preview" aria-label={`Open ${person.room} camera feed`}>
          <Photo src={images.livingRoom} alt={`${person.room} camera preview`} />
          <span className="camera-preview__label">{person.room} · Preview</span>
          <span className="camera-preview__expand"><Expand size={18} /></span>
        </Link>
      </section>
    </div>
  )
}
