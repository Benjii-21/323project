import { useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { formatCurrency } from '../../data/cryptoData'

function genData(price, days) {
  const data = []
  let p = price * (1 - Math.random() * 0.2 - 0.1)
  const pts = Math.min(Math.max(Math.floor(days * 24), 24), 365)

  for (let i = pts; i >= 0; i--) {
    p = Math.max(p + (Math.random() - 0.47) * (price * 0.02), price * 0.5)
    const d = new Date()
    d.setDate(d.getDate() - i)
    data.push({
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: parseFloat(p.toFixed(p < 1 ? 4 : 2)),
    })
  }
  data[data.length - 1].price = price
  return data
}

const ranges = [
  { label: '1H', days: 0.042 },
  { label: '1D', days: 1 },
  { label: '1W', days: 7 },
  { label: '1M', days: 30 },
  { label: '1Y', days: 365 },
]

function Tip({ active, payload }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-cb-border rounded-xl p-3 shadow-lg">
      <p className="text-sm font-semibold text-cb-dark">{formatCurrency(payload[0].value)}</p>
      <p className="text-xs text-cb-gray mt-1">{payload[0].payload.date}</p>
    </div>
  )
}

export default function PriceChart({ coin }) {
  const [range, setRange] = useState('1W')
  const [hovered, setHovered] = useState(null)

  const days = ranges.find(r => r.label === range)?.days || 7
  const data = genData(coin.price, days)

  const start = data[0]?.price || coin.price
  const end = data[data.length - 1]?.price || coin.price
  const up = end >= start
  const diff = end - start
  const pct = ((diff / start) * 100).toFixed(2)
  const color = up ? '#05B169' : '#F0616D'

  return (
    <div>
      <div className="mb-6">
        <p className="text-3xl font-bold text-cb-dark">{formatCurrency(hovered ?? coin.price)}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className={`text-sm font-medium ${up ? 'text-cb-green' : 'text-cb-red'}`}>
            {up ? '+' : ''}{formatCurrency(Math.abs(diff))} ({up ? '+' : ''}{pct}%)
          </span>
          <span className="text-xs text-cb-gray">Past {range}</span>
        </div>
      </div>

      <div className="h-56 -mx-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            onMouseMove={e => e.activePayload?.[0] && setHovered(e.activePayload[0].value)}
            onMouseLeave={() => setHovered(null)}
          >
            <defs>
              <linearGradient id={`g-${coin.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.15} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#5B616E' }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
            <YAxis tick={{ fontSize: 11, fill: '#5B616E' }} tickLine={false} axisLine={false} tickFormatter={v => formatCurrency(v)} width={80} domain={['auto', 'auto']} />
            <Tooltip content={<Tip />} />
            <Area type="monotone" dataKey="price" stroke={color} strokeWidth={2} fill={`url(#g-${coin.id})`} dot={false} activeDot={{ r: 4, fill: color, stroke: 'white', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center gap-1 mt-4">
        {ranges.map(r => (
          <button
            key={r.label}
            onClick={() => setRange(r.label)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${range === r.label ? 'bg-cb-blue text-white' : 'text-cb-gray hover:text-cb-dark hover:bg-cb-gray-light'}`}
          >
            {r.label}
          </button>
        ))}
      </div>
    </div>
  )
}
