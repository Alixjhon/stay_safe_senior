export type AlertKind = 'confirmed-fall' | 'possible-fall' | 'sos' | 'zone' | 'heart' | 'inactivity'
export type Severity = 'critical' | 'warning' | 'info'

export interface SafetyAlert {
  id: string
  kind: AlertKind
  severity: Severity
  title: string
  detail: string
  time: string
  confidence?: number
  image?: string
  resolved: boolean
}

export interface Device {
  id: string
  name: string
  location: string
  kind: 'heart-rate' | 'fall-detection' | 'camera'
  online: boolean
  battery?: number
  power: string
  sensors: { label: string; ok: boolean }[]
  lastSync: string
}
