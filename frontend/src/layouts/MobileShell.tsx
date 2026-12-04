import { Outlet, useLocation } from 'react-router-dom'
import BottomNav from '../components/BottomNav'

export default function MobileShell() {
  const { pathname } = useLocation()
  const isHome = pathname === '/home' || pathname === '/camera' || pathname === '/devices' || pathname === '/elder-profile'
  const isTalk = pathname === '/talk'
  const isSettings = pathname === '/settings'
  const isAlerts = pathname === '/alerts'
  const isElderProfile = pathname === '/elder-profile'

  return (
    <div className="stage">
      <div className={`phone${isHome ? ' phone--home' : ''}${isTalk ? ' phone--talk' : ''}${isSettings ? ' phone--settings' : ''}${isAlerts ? ' phone--alerts' : ''}${isElderProfile ? ' phone--elder-profile' : ''}`}>
        <main className={`screen${isHome ? ' screen--home' : ''}${isTalk ? ' screen--talk' : ''}${isSettings ? ' screen--settings' : ''}${isAlerts ? ' screen--alerts' : ''}${isElderProfile ? ' screen--elder-profile' : ''}`}>
          <Outlet />
        </main>
        <BottomNav />
      </div>
    </div>
  )
}
