import { useState } from 'react'
import { ArrowRight, Bell, Camera, Check, Heart, MessageCircle, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import BrandMark from '../components/BrandMark'
import { GUIDE_HIDDEN_STORAGE_KEY } from '../data/guidePreference'

const guideItems = [
  { icon: Heart, title: 'Home', description: 'See a quick overview of care and the latest status.' },
  { icon: Bell, title: 'Alerts', description: 'Review important updates and follow up when needed.' },
  { icon: Camera, title: 'Camera', description: 'Check the camera view and keep an eye on shared spaces.' },
  { icon: MessageCircle, title: 'Talk', description: 'Start a call to feel a little closer, wherever you are.' },
  { icon: ShieldCheck, title: 'Devices', description: 'Check connected devices and their current status.' },
]

export default function Guide() {
  const navigate = useNavigate()
  const [hideGuide, setHideGuide] = useState(false)

  function exploreApp() {
    if (hideGuide) {
      localStorage.setItem(GUIDE_HIDDEN_STORAGE_KEY, 'true')
    }
    navigate('/home')
  }

  return (
    <main className="onboarding-page guide-page">
      <header className="onboarding-header">
        <span className="brand brand--dark"><BrandMark /><span>staysafe<span className="brand__light"> senior</span></span></span>
        <span className="onboarding-secure"><ShieldCheck size={15} /> Here whenever you need us</span>
      </header>
      <div className="guide-layout">
        <section className="guide-content">
          <span className="setup-kicker">A QUICK TOUR</span>
          <h1>How to use StaySafe</h1>
          <p className="guide-intro">Everything you need to stay connected and support the people you care about.</p>
          <div className="guide-list">
            {guideItems.map(({ icon: Icon, title, description }, index) => (
              <article className="guide-item" key={title}>
                <span className="guide-item__icon"><Icon size={19} /></span>
                <div><h2>{title}</h2><p>{description}</p></div>
                <span className="guide-item__number">0{index + 1}</span>
              </article>
            ))}
          </div>
          <label className="guide-skip">
            <input type="checkbox" checked={hideGuide} onChange={event => setHideGuide(event.target.checked)} />
            <span className="guide-skip__check" aria-hidden="true">{hideGuide && <Check size={13} />}</span>
            <span>Don’t show this again</span>
          </label>
          <button className="setup-continue guide-continue" type="button" onClick={exploreApp}>
            Explore the app <ArrowRight size={17} />
          </button>
        </section>
      </div>
    </main>
  )
}
