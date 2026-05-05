import { Link } from 'react-router-dom'
import { formatCurrency } from '../../data/cryptoData'

function MiniChart({ data, positive }) {
  if (!data || data.length < 2) return null
  const w = 120, h = 40
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const pts = data.map((v, i) => [`${(i / (data.length - 1)) * w}`, `${h - ((v - min) / range) * (h - 4) - 2}`])
  const polyPts = pts.map(p => p.join(',')).join(' ')
  const fillPath = `M0,${h} ${polyPts} ${w},${h}`
  const color = positive ? '#05B169' : '#F0616D'

  return (
    <svg width={w} height={h} className="overflow-hidden">
      <path d={fillPath} fill={positive ? 'rgba(5,177,105,0.1)' : 'rgba(240,97,109,0.1)'} />
      <polyline points={polyPts} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

export default function CryptoCard({ coin }) {
  const up = coin.change24h >= 0

  return (
    <Link to={`/asset/${coin.id}`}>
      <div className="card group cursor-pointer">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: coin.color }}>
              {coin.symbol.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-semibold text-cb-dark">{coin.name}</p>
              <p className="text-xs text-cb-gray">{coin.symbol}</p>
            </div>
          </div>
          <span className={`text-sm font-semibold px-2 py-1 rounded-lg ${up ? 'text-cb-green bg-green-50' : 'text-cb-red bg-red-50'}`}>
            {up ? '+' : ''}{coin.change24h.toFixed(2)}%
          </span>
        </div>
        <div className="flex justify-center my-3">
          <MiniChart data={coin.sparkline} positive={up} />
        </div>
        <p className="text-lg font-bold text-cb-dark mt-3">{formatCurrency(coin.price)}</p>
      </div>
    </Link>
  )
}
