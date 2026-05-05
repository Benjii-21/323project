import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { formatCurrency } from '../../data/cryptoData'

function Sparkline({ data, positive }) {
  if (!data || data.length < 2) return null
  const w = 80, h = 32
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(' ')

  return (
    <svg width={w} height={h} className="overflow-visible">
      <polyline points={pts} fill="none" stroke={positive ? '#05B169' : '#F0616D'} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

export default function CryptoRow({ coin, rank }) {
  const { watchlist, toggleWatchlist } = useApp()
  const watched = watchlist.includes(coin.id)
  const up = coin.change24h >= 0

  return (
    <tr className="group hover:bg-gray-50 transition-colors">
      <td className="py-4 pl-4 pr-2 text-sm text-cb-gray w-10">{rank}</td>
      <td className="py-4 pr-3 w-8">
        <button
          onClick={e => { e.preventDefault(); toggleWatchlist(coin.id) }}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <svg className={`w-4 h-4 ${watched ? 'text-yellow-400' : 'text-gray-300 hover:text-gray-400'}`} fill={watched ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
        </button>
      </td>
      <td className="py-4 pr-4">
        <Link to={`/asset/${coin.id}`} className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0" style={{ backgroundColor: coin.color }}>
            {coin.symbol.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-semibold text-cb-dark group-hover:text-cb-blue transition-colors">{coin.name}</p>
            <p className="text-xs text-cb-gray">{coin.symbol}</p>
          </div>
        </Link>
      </td>
      <td className="py-4 pr-4 text-sm font-medium text-cb-dark text-right">{formatCurrency(coin.price)}</td>
      <td className="py-4 pr-4 text-right">
        <span className={`text-sm font-medium ${up ? 'text-cb-green' : 'text-cb-red'}`}>
          {up ? '+' : ''}{coin.change24h.toFixed(2)}%
        </span>
      </td>
      <td className="hidden lg:table-cell py-4 pr-4 text-sm text-cb-gray text-right">{formatCurrency(coin.marketCap, true)}</td>
      <td className="hidden md:table-cell py-4 pr-4 text-right">
        <div className="flex justify-end">
          <Sparkline data={coin.sparkline} positive={up} />
        </div>
      </td>
      <td className="py-4 pr-4">
        <Link to={`/asset/${coin.id}`}>
          <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-cb-blue text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-cb-blue-dark">
            Trade
          </button>
        </Link>
      </td>
    </tr>
  )
}
