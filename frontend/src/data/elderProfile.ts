import { person } from './mock'

export interface ElderProfile {
  name: string
  age: number
  birthDate: string
  phone: string
  address: string
  emergencyContact: string
  careNeeds: string
  room: string
}

const storageKey = 'staysafe-elder-profile'

const defaultProfile: ElderProfile = {
  name: person.name,
  age: person.age,
  birthDate: '',
  phone: '',
  address: person.place,
  emergencyContact: '',
  careNeeds: person.careNeeds,
  room: person.room,
}

function isElderProfile(value: unknown): value is ElderProfile {
  if (!value || typeof value !== 'object') return false
  const profile = value as Record<string, unknown>
  return typeof profile.name === 'string'
    && typeof profile.age === 'number'
    && Number.isInteger(profile.age)
    && typeof profile.birthDate === 'string'
    && typeof profile.phone === 'string'
    && typeof profile.address === 'string'
    && typeof profile.emergencyContact === 'string'
    && typeof profile.careNeeds === 'string'
    && typeof profile.room === 'string'
}

export function getElderProfile(): ElderProfile {
  const storedProfile = localStorage.getItem(storageKey)
  if (storedProfile === null) return { ...defaultProfile }

  const profile: unknown = JSON.parse(storedProfile)
  if (!isElderProfile(profile)) {
    throw new Error('Saved elderly profile is invalid.')
  }
  return profile
}

export function saveElderProfile(profile: ElderProfile) {
  localStorage.setItem(storageKey, JSON.stringify(profile))
}
