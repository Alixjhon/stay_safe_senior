import type { Device, SafetyAlert } from '../types'

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`

export const images = {
  portrait: img('photo-1544005313-94ddf0286df2'),
  livingRoom: img('photo-1586023492125-27b2c045efd7'),
  kitchen: img('photo-1556911220-bff31c812dba'),
}

export const person = {
  name: 'Jhon Gabriel Duran',
  age: 78,
  place: 'Maramag, Bukidnon',
  careNeeds: 'Assisted mobility',
  room: 'Living room',
}
export const caregiver = { name: 'Alix Jhon Escobal' }

export const initialAlerts: SafetyAlert[] = [
  { id: 'a1', kind: 'confirmed-fall', severity: 'critical', title: 'Confirmed fall', detail: 'Camera and bracelet both detected a fall in the living room.', time: '10:12 AM', confidence: 95, image: images.livingRoom, resolved: false },
  { id: 'a2', kind: 'possible-fall', severity: 'warning', title: 'Possible fall', detail: 'Only the bracelet detected a sudden impact.', time: '9:48 AM', confidence: 62, resolved: false },
  { id: 'a3', kind: 'zone', severity: 'warning', title: 'Entered restricted zone', detail: `${person.name} entered the kitchen stove area.`, time: '9:42 AM', image: images.kitchen, resolved: false },
  { id: 'a4', kind: 'heart', severity: 'warning', title: 'High heart rate', detail: '128 BPM, above the 110 BPM limit.', time: 'Yesterday', resolved: true },
  { id: 'a5', kind: 'inactivity', severity: 'info', title: 'No movement for 3 hours', detail: 'No activity detected in monitored areas.', time: 'Yesterday', resolved: true },
]

export const devices: Device[] = [
  { id: 'd1', name: 'Heart rate band', location: `${person.name} · Wrist`, kind: 'heart-rate', online: true, battery: 82, power: '82%', lastSync: 'Just now', sensors: [{ label: 'Heart rate', ok: true }, { label: 'SOS button', ok: true }] },
  { id: 'd2', name: 'Fall detection sensor', location: `${person.name} · Waist`, kind: 'fall-detection', online: true, battery: 64, power: '64%', lastSync: 'Just now', sensors: [{ label: 'Gyroscope', ok: true }, { label: 'Fall detection', ok: true }] },
  { id: 'd3', name: 'Living room camera', location: 'Living room · Wi-Fi', kind: 'camera', online: true, power: 'Plugged in', lastSync: 'Just now', sensors: [{ label: 'Video', ok: true }, { label: 'Fall detection', ok: true }, { label: 'Zone detection', ok: true }] },
]

export const activity = [
  { time: '9:42 AM', text: 'Entered the kitchen zone' },
  { time: '9:30 AM', text: 'Heart rate normal at 74 BPM' },
  { time: '8:10 AM', text: 'Bracelet finished charging' },
  { time: '7:05 AM', text: 'First movement of the day' },
]
