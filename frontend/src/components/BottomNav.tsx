import { NavLink } from 'react-router-dom'
import { Camera, House, Mic, Settings, Watch } from 'lucide-react'

const tabs = [
  { to: '/home', label: 'Home', Icon: House },
  { to: '/camera', label: 'Camera', Icon: Camera },
  { to: '/talk', label: 'Talk', Icon: Mic, center: true },
  { to: '/devices', label: 'Devices', Icon: Watch },
  { to: '/settings', label: 'Settings', Icon: Settings },
]

export default function BottomNav() {
  return (
    <nav className="nav" aria-label="Main">
      {tabs.map(({ to, label, Icon, center }) => (
        <NavLink key={to} to={to} end className={({ isActive }) => `nav__item${center ? ' nav__item--center' : ''}${isActive ? ' is-active' : ''}`}>
          <Icon size={center ? 24 : 22} strokeWidth={1.75} />
          {!center && <span>{label}</span>}
        </NavLink>
      ))}
    </nav>
  )
}
