import { useEffect, useState } from 'react'

/** Simulates a live heart-rate feed. Replace with a WebSocket/MQTT stream later. */
export function useLiveBpm(initial = 72, length = 30) {
  const [series, setSeries] = useState<number[]>(() => Array.from({ length }, () => initial))
  useEffect(() => {
    const t = setInterval(() => {
      setSeries((s) => {
        const next = Math.max(58, Math.min(96, s[s.length - 1] + Math.round((Math.random() - 0.5) * 6)))
        return [...s.slice(1), next]
      })
    }, 1200)
    return () => clearInterval(t)
  }, [])
  return series
}
