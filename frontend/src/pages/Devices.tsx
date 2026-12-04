import { useState } from 'react'
import { Battery, Bell, Camera, Check, ChevronRight, Heart, Plus, ScanLine, Signal, Plug } from 'lucide-react'
import { Link } from 'react-router-dom'
import Photo from '../components/Photo'
import { caregiver, devices, images, person } from '../data/mock'
import type { Device } from '../types'

const deviceIcons = {
  'heart-rate': Heart,
  'fall-detection': ScanLine,
  camera: Camera,
}

export default function Devices() {
  const [showPairingMessage, setShowPairingMessage] = useState(false)
  const connectedCount = devices.filter((device) => device.online).length
  const initials = person.name.split(' ').map((part) => part[0]).slice(0, 2).join('')

  return (
    <div className="devices-dashboard">
      <header className="home-greeting">
        <Photo src={images.portrait} alt="Caregiver profile" className="home-greeting__avatar" />
        <div className="home-greeting__text">
          <p>Good morning,</p>
          <strong>{caregiver.name}</strong>
        </div>
        <Link to="/alerts" className="home-notifications" aria-label="Notifications">
          <Bell size={19} strokeWidth={1.8} />
        </Link>
      </header>

      <div className="devices-title">
        <div>
          <h1>Devices</h1>
          <p>Stay connected to {person.name}’s care.</p>
        </div>
        <span className="home-sample">Sample data</span>
      </div>

      <section className="devices-summary" aria-label="Device connection summary">
        <span className="devices-summary__icon"><Check size={19} strokeWidth={2.2} /></span>
        <div className="devices-summary__text">
          <strong>{connectedCount === devices.length ? 'All devices connected' : 'Device connection status'}</strong>
          <span>{connectedCount} online · Synced just now</span>
        </div>
        <Signal className="devices-summary__signal" size={18} />
      </section>

      <section className="devices-list">
        <div className="devices-list__heading">
          <h2>Paired devices</h2>
          <span>{devices.length} devices</span>
        </div>
        <div className="paired-devices">
          {devices.map((device) => <PairedDevice key={device.id} device={device} />)}
        </div>
      </section>

      <div className="devices-add-wrap">
        <button type="button" className="devices-add" onClick={() => setShowPairingMessage(true)}>
          <Plus size={19} /> Add device
        </button>
        {showPairingMessage && <p className="devices-add__message" role="status">Device pairing will be available soon.</p>}
      </div>
    </div>
  )
}

function PairedDevice({ device }: { device: Device }) {
  const Icon = deviceIcons[device.kind]
  const content = (
    <>
      <span className={`paired-device__icon paired-device__icon--${device.kind}`}><Icon size={21} strokeWidth={1.8} /></span>
      <div className="paired-device__main">
        <div className="paired-device__heading">
          <div className="paired-device__titles">
            <strong>{device.name}</strong>
            <span>{device.location}</span>
          </div>
          <ChevronRight className="paired-device__chevron" size={19} />
        </div>
        <div className="paired-device__meta">
          <span className="paired-device__connected"><i />{device.online ? 'Connected' : 'Offline'}</span>
          <span className="paired-device__power">
            {device.battery !== undefined ? <Battery size={15} /> : <Plug size={15} />}
            {device.power}
          </span>
        </div>
      </div>
    </>
  )

  return device.kind === 'camera' ? (
    <Link to="/camera" className="paired-device" aria-label={`View ${device.name}`}>
      {content}
    </Link>
  ) : (
    <article className="paired-device">
      {content}
    </article>
  )
}
