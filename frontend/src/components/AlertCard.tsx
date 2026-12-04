import { AlertTriangle, CheckCheck, HeartPulse, MapPinned, Moon, Siren } from 'lucide-react'
import type { AlertKind, SafetyAlert } from '../types'
import Photo from './Photo'

const icons: Record<AlertKind, typeof Siren> = {
  'confirmed-fall': Siren, 'possible-fall': AlertTriangle, sos: Siren, zone: MapPinned, heart: HeartPulse, inactivity: Moon,
}

interface Props { alert: SafetyAlert; onResolve: (id: string) => void }

export default function AlertCard({ alert, onResolve }: Props) {
  const Icon = icons[alert.kind]
  return (
    <article className={`alert alert--${alert.severity}${alert.resolved ? ' is-resolved' : ''}`}>
      <div className="alert__head">
        <span className="alert__icon"><Icon size={20} /></span>
        <div>
          <h3>{alert.title}</h3>
          <p>{alert.detail}</p>
        </div>
        <time>{alert.time}</time>
      </div>
      {alert.confidence && (
        <div className="meter" aria-label={`Confidence ${alert.confidence}%`}>
          <div className="meter__bar"><span style={{ width: `${alert.confidence}%` }} /></div>
          <small>{alert.confidence >= 90 ? 'High' : 'Moderate'} confidence · {alert.confidence}%</small>
        </div>
      )}
      {alert.image && <Photo src={alert.image} alt={`Captured image for ${alert.title}`} className="alert__img" />}
      {!alert.resolved && (
        <div className="alert__actions">
          <button className="btn btn--primary">Call emergency ambulance</button>
          <button className="btn btn--ghost" onClick={() => onResolve(alert.id)}><CheckCheck size={16} /> Mark resolved</button>
        </div>
      )}
    </article>
  )
}
