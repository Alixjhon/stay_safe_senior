import { PointerEvent as ReactPointerEvent, useState } from 'react'
import { Check, ChevronRight, Expand, MapPin, Radio, RotateCcw, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import Photo from '../components/Photo'
import { devices, images, person } from '../data/mock'

type Point = { x: number; y: number }
type HazardZone = { name: string; points: Point[] }

export default function Camera() {
  const camera = devices.find((device) => device.kind === 'camera')
  const [isDrawing, setIsDrawing] = useState(false)
  const [points, setPoints] = useState<Point[]>([])
  const [hazardZones, setHazardZones] = useState<HazardZone[]>([])
  const [zoneName, setZoneName] = useState('')
  const [drawError, setDrawError] = useState('')

  if (!camera) {
    throw new Error('Safety camera device is missing from the configured devices.')
  }

  function addPoint(event: ReactPointerEvent<SVGSVGElement>) {
    if (!isDrawing) return
    event.preventDefault()
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = Math.max(0, Math.min(360, ((event.clientX - bounds.left) / bounds.width) * 360))
    const y = Math.max(0, Math.min(245, ((event.clientY - bounds.top) / bounds.height) * 245))
    setPoints(current => [...current, { x: Math.round(x), y: Math.round(y) }])
    setDrawError('')
  }

  function finishDrawing() {
    if (points.length < 3) {
      setDrawError('Tap at least 3 points on the camera view to outline a place.')
      return
    }
    const name = zoneName.trim() || `Hazardous place ${hazardZones.length + 1}`
    setHazardZones(current => [...current, { name, points }])
    setPoints([])
    setZoneName('')
    setDrawError('')
    setIsDrawing(false)
  }

  function cancelDrawing() {
    setPoints([])
    setZoneName('')
    setDrawError('')
    setIsDrawing(false)
  }

  return (
    <div className="camera-page">
      <header className="camera-page__heading">
        <p className="camera-page__eyebrow">STAYSAFE SENIOR</p>
        <h1>Camera</h1>
        <p className="camera-page__subtitle">Check in on {person.name}’s space.</p>
      </header>

      <section className={`camera-page__feed${isDrawing ? ' is-drawing' : ''}`} aria-label={`${person.room} camera preview`}>
        <Photo src={images.livingRoom} alt={`${person.room} camera preview`} />
        <span className="camera-page__room">{person.room} · Preview</span>
        <span className="camera-page__expand" aria-hidden="true"><Expand size={18} /></span>
        <svg
          className="camera-page__zone-layer"
          viewBox="0 0 360 245"
          preserveAspectRatio="none"
          role="application"
          aria-label={isDrawing ? 'Tap on the camera preview to outline a hazardous place' : 'Hazardous place outlines'}
          onPointerDown={addPoint}
        >
          {hazardZones.map((zone, index) => (
            <g className="camera-page__zone" key={`${zone.name}-${index}`}>
              <polygon points={zone.points.map(point => `${point.x},${point.y}`).join(' ')} />
              <text x={zone.points[0]?.x + 6} y={zone.points[0]?.y - 7}>{zone.name}</text>
            </g>
          ))}
          {points.length > 2 && <polygon className="camera-page__zone-preview" points={points.map(point => `${point.x},${point.y}`).join(' ')} />}
          {points.length > 1 && <polyline className="camera-page__zone-draft" points={points.map(point => `${point.x},${point.y}`).join(' ')} />}
          {points.map((point, index) => <circle className="camera-page__zone-point" key={`${point.x}-${point.y}-${index}`} cx={point.x} cy={point.y} r="4" />)}
        </svg>
        {isDrawing && <span className="camera-page__draw-hint"><MapPin size={14} /> Tap around the edge of the place</span>}
      </section>

      <section className="camera-page__hazards" aria-label="Hazardous places">
        {!isDrawing ? (
          <button className="camera-page__add-zone" type="button" onClick={() => { setIsDrawing(true); setPoints([]); setDrawError('') }}>
            <MapPin size={17} /> Add hazardous place <ChevronRight size={17} />
          </button>
        ) : (
          <>
            <label className="camera-page__zone-name">
              <span>Place name <i>Optional</i></span>
              <input value={zoneName} onChange={event => { setZoneName(event.target.value); setDrawError('') }} placeholder="e.g. Stove area" />
            </label>
            <p className="camera-page__draw-instructions">Tap 3 or more points on the camera view to draw a boundary.</p>
            <div className="camera-page__draw-actions">
              <span>{points.length} {points.length === 1 ? 'point' : 'points'}</span>
              <button type="button" onClick={() => setPoints(current => current.slice(0, -1))} disabled={points.length === 0}><RotateCcw size={14} /> Undo</button>
              <button type="button" onClick={() => setPoints([])} disabled={points.length === 0}><X size={14} /> Clear</button>
              <button className="is-save" type="button" onClick={finishDrawing}><Check size={15} /> Save place</button>
              <button className="is-cancel" type="button" onClick={cancelDrawing}>Cancel</button>
            </div>
            {drawError && <p className="camera-page__draw-error" role="alert">{drawError}</p>}
          </>
        )}
        {hazardZones.length > 0 && (
          <div className="camera-page__saved-zones">
            {hazardZones.map((zone, index) => (
              <span className="camera-page__saved-zone" key={`${zone.name}-${index}`}>
                <MapPin size={13} /> {zone.name}
                <button type="button" aria-label={`Remove ${zone.name}`} onClick={() => setHazardZones(current => current.filter((_, zoneIndex) => zoneIndex !== index))}><X size={13} /></button>
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="camera-page__status card">
        <div className="camera-page__status-icon"><Radio size={19} /></div>
        <div className="camera-page__status-copy">
          <strong>{camera.name}</strong>
          <span>{camera.location} · Last sync: {camera.lastSync}</span>
        </div>
        <span className={`status${camera.online ? ' is-on' : ''}`}>{camera.online ? 'Online' : 'Offline'}</span>
      </section>

      <Link to="/devices" className="camera-page__devices">
        Camera and device details <ChevronRight size={18} />
      </Link>
    </div>
  )
}
