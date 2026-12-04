import { useEffect, useState } from 'react'
import { Mic, MicOff, PhoneOff, Volume2 } from 'lucide-react'
import Photo from '../components/Photo'
import { images, person } from '../data/mock'

export default function Talk() {
  const [live, setLive] = useState(false)
  const [muted, setMuted] = useState(false)
  const [sec, setSec] = useState(0)

  useEffect(() => {
    if (!live) {
      setSec(0)
      return
    }
    const t = setInterval(() => setSec((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [live])

  const clock = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`

  return (
    <div className="talk talk--page">
      <header className="talk__heading">
        <p className="talk__eyebrow">STAYSAFE SENIOR</p>
        <h1>Talk</h1>
        <p>Stay close, wherever you are.</p>
      </header>

      <section className="talk__profile" aria-label={`Call ${person.name}`}>
        <div className={`talk__ring${live ? ' is-live' : ''}`}>
          <Photo src={images.portrait} alt={person.name} className="talk__avatar" />
        </div>
        <h2>{person.name}</h2>
        <p className="talk__connection" aria-live="polite">
          <i className={live ? 'is-live' : ''} />
          {live ? `Connected through bracelet · ${clock}` : 'Bracelet online · ready to talk'}
        </p>
        {live && <div className="wave" aria-hidden>{Array.from({ length: 21 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 70}ms` }} />)}</div>}
      </section>

      <div className="talk__actions">
        <p>{live ? 'Call in progress' : 'A familiar voice can make all the difference.'}</p>
        <div className="talk__controls">
          {live ? (
            <>
              <button className="round" onClick={() => setMuted(!muted)} aria-label={muted ? 'Unmute' : 'Mute'}>{muted ? <MicOff /> : <Mic />}</button>
              <button className="round round--end" onClick={() => setLive(false)} aria-label="End call"><PhoneOff /></button>
              <button className="round" aria-label="Speaker"><Volume2 /></button>
            </>
          ) : (
            <button className="btn btn--primary btn--xl" onClick={() => setLive(true)}><Mic size={20} /> Start voice call</button>
          )}
        </div>
      </div>
    </div>
  )
}
