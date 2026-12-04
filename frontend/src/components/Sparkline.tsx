export default function Sparkline({ data, height = 80 }: { data: number[]; height?: number }) {
  const w = 300
  const min = Math.min(...data) - 4
  const max = Math.max(...data) + 4
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, height - ((v - min) / (max - min)) * height])
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  return (
    <svg className="spark" viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="sg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2A835F" stopOpacity=".55" />
          <stop offset="1" stopColor="#2A835F" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${w},${height} L0,${height} Z`} fill="url(#sg)" />
      <path d={line} fill="none" stroke="#8BBB92" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
