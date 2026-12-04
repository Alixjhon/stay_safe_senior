import { useState } from 'react'

/** Image with a graceful gradient fallback when offline. */
export default function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <div className={`photo photo--fallback ${className}`} role="img" aria-label={alt} />
  ) : (
    <img className={`photo ${className}`} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
  )
}
