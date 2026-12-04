import { useMemo, useState } from 'react'
import AlertCard from '../components/AlertCard'
import { initialAlerts, person } from '../data/mock'

const filters = ['All', 'Open', 'Resolved'] as const

export default function Alerts() {
  const [alerts, setAlerts] = useState(initialAlerts)
  const [filter, setFilter] = useState<(typeof filters)[number]>('Open')
  const visible = useMemo(
    () => alerts.filter((a) => (filter === 'All' ? true : filter === 'Open' ? !a.resolved : a.resolved)),
    [alerts, filter],
  )
  const openCount = alerts.filter((alert) => !alert.resolved).length
  const resolve = (id: string) => setAlerts((l) => l.map((a) => (a.id === id ? { ...a, resolved: true } : a)))

  return (
    <div className="alerts-page">
      <header className="alerts-heading">
        <p className="alerts-heading__eyebrow">STAYSAFE SENIOR</p>
        <div className="alerts-heading__title">
          <div>
            <h1>Alerts</h1>
            <p>Stay informed about {person.name}.</p>
          </div>
          <span className="alerts-count">{openCount} open</span>
        </div>
      </header>
      <div className="chips alerts-filters" role="tablist" aria-label="Filter alerts">
        {filters.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? 'chip is-on' : 'chip'} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      {visible.length === 0 && <p className="empty">Nothing here. {person.name} has no open alerts.</p>}
      {visible.map((a) => <AlertCard key={a.id} alert={a} onResolve={resolve} />)}
    </div>
  )
}
