import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { cryptoData, formatCurrency, formatNumber } from '../data/cryptoData'
import PriceChart from '../components/crypto/PriceChart'
import { useApp } from '../context/AppContext'

function StatRow({ label, value }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <span className="text-sm text-cb-gray">{label}</span>
      <span className="text-sm font-medium text-cb-dark">{value}</span>
    </div>
  )
}

function TradingPanel({ coin }) {
  const [tab, setTab] = useState('buy')
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState('USD')
  const { user } = useApp()
  const navigate = useNavigate()

  const cryptoAmt = amount && coin.price ? (parseFloat(amount) / coin.price).toFixed(6) : ''

  const handleTrade = () => {
    if (!user) return navigate('/signup')
    alert(`${tab === 'buy' ? 'Bought' : 'Sold'} ${cryptoAmt} ${coin.symbol}`)
    setAmount('')
  }

  return (
    <div className="bg-white border border-cb-border rounded-2xl p-6 sticky top-20">
      <div className="flex bg-cb-gray-light rounded-xl p-1 mb-5">
        {['buy', 'sell'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold capitalize transition-all ${tab === t ? 'bg-white text-cb-dark shadow-sm' : 'text-cb-gray'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mb-4">
        <label className="text-xs font-medium text-cb-gray uppercase tracking-wider mb-2 block">
          {tab === 'buy' ? 'I want to spend' : 'I want to sell'}
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-cb-gray font-medium text-sm">
            {currency === 'USD' ? '$' : coin.symbol}
          </span>
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full pl-8 pr-20 py-3.5 border border-cb-border rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-cb-blue focus:border-transparent"
          />
          <button
            onClick={() => setCurrency(c => c === 'USD' ? coin.symbol : 'USD')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-cb-blue bg-cb-blue-light px-2 py-1 rounded-lg"
          >
            {currency}
          </button>
        </div>
        {amount && <p className="text-xs text-cb-gray mt-2">≈ {currency === 'USD' ? `${cryptoAmt} ${coin.symbol}` : formatCurrency(parseFloat(amount) * coin.price)}</p>}
      </div>

      <div className="flex gap-2 mb-5">
        {['$25', '$50', '$100', '$200'].map(q => (
          <button key={q} onClick={() => setAmount(q.replace('$', ''))} className="flex-1 text-xs font-medium text-cb-blue bg-cb-blue-light hover:bg-blue-100 py-1.5 rounded-lg transition-colors">
            {q}
          </button>
        ))}
      </div>

      {amount && (
        <div className="bg-gray-50 rounded-xl p-3 mb-4 text-xs space-y-2">
          <div className="flex justify-between text-cb-gray">
            <span>{coin.symbol} price</span>
            <span className="text-cb-dark font-medium">{formatCurrency(coin.price)}</span>
          </div>
          <div className="flex justify-between text-cb-gray">
            <span>Platform fee</span>
            <span className="text-cb-dark font-medium">{formatCurrency(parseFloat(amount || 0) * 0.014)}</span>
          </div>
          <div className="flex justify-between font-semibold border-t border-gray-200 pt-2">
            <span>Total</span>
            <span>{formatCurrency(parseFloat(amount || 0) * 1.014)}</span>
          </div>
        </div>
      )}

      <button
        onClick={handleTrade}
        disabled={!amount || parseFloat(amount) <= 0}
        className="w-full bg-cb-blue hover:bg-cb-blue-dark text-white font-semibold py-4 rounded-xl text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {user ? `Preview ${tab}` : `Sign in to ${tab}`}
      </button>
      <p className="text-xs text-cb-gray text-center mt-3">By trading, you agree to our Terms</p>
    </div>
  )
}

export default function AssetDetail() {
  const { id } = useParams()
  const coin = cryptoData.find(c => c.id === id)
  const { watchlist, toggleWatchlist } = useApp()

  if (!coin) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-xl font-semibold text-cb-dark mb-4">Asset not found</p>
        <Link to="/explore" className="btn-primary">Browse all assets</Link>
      </div>
    )
  }

  const watched = watchlist.includes(coin.id)
  const up = coin.change24h >= 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="flex items-center gap-2 mb-6">
        <Link to="/explore" className="flex items-center gap-1 text-sm text-cb-gray hover:text-cb-dark">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Explore
        </Link>
        <span className="text-cb-gray">/</span>
        <span className="text-sm text-cb-dark font-medium">{coin.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-cb-border rounded-2xl p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md" style={{ backgroundColor: coin.color }}>
                  {coin.symbol.charAt(0)}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-cb-dark">{coin.name}</h1>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-medium text-white bg-cb-gray px-2 py-0.5 rounded">{coin.symbol}</span>
                    <span className={`text-sm font-semibold ${up ? 'text-cb-green' : 'text-cb-red'}`}>
                      {up ? '+' : ''}{coin.change24h.toFixed(2)}%
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => toggleWatchlist(coin.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all ${watched ? 'border-yellow-400 text-yellow-600 bg-yellow-50' : 'border-cb-border text-cb-gray hover:border-cb-dark hover:text-cb-dark'}`}
              >
                <svg className="w-4 h-4" fill={watched ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
                {watched ? 'Watching' : 'Watchlist'}
              </button>
            </div>
            <PriceChart coin={coin} />
          </div>

          <div className="bg-white border border-cb-border rounded-2xl p-6">
            <h2 className="text-lg font-bold text-cb-dark mb-3">About {coin.name}</h2>
            <p className="text-sm text-cb-gray leading-relaxed">{coin.description}</p>
            <div className="mt-4 pt-4 border-t border-cb-border">
              <h3 className="text-sm font-semibold text-cb-dark mb-3">Resources</h3>
              <div className="flex flex-wrap gap-2">
                {['Whitepaper', 'Website', 'GitHub', 'Reddit'].map(r => (
                  <a key={r} href="#" className="text-xs font-medium text-cb-blue bg-cb-blue-light px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors flex items-center gap-1">
                    {r}
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white border border-cb-border rounded-2xl p-6">
            <h2 className="text-lg font-bold text-cb-dark mb-4">{coin.name} statistics</h2>
            <StatRow label="Price" value={formatCurrency(coin.price)} />
            <StatRow label="24h change" value={<span className={up ? 'text-cb-green' : 'text-cb-red'}>{up ? '+' : ''}{formatCurrency(coin.changeAmount)} ({up ? '+' : ''}{coin.change24h.toFixed(2)}%)</span>} />
            <StatRow label="Market cap" value={formatCurrency(coin.marketCap, true)} />
            <StatRow label="24h volume" value={formatCurrency(coin.volume24h, true)} />
            <StatRow label="Circulating supply" value={`${formatNumber(coin.supply, true)} ${coin.symbol}`} />
          </div>
        </div>

        <div className="lg:col-span-1">
          <TradingPanel coin={coin} />
          <div className="mt-6 bg-white border border-cb-border rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-cb-dark mb-4">Similar assets</h3>
            <div className="space-y-3">
              {cryptoData.filter(c => c.id !== coin.id).slice(0, 4).map(c => (
                <Link key={c.id} to={`/asset/${c.id}`} className="flex items-center justify-between group">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: c.color }}>
                      {c.symbol.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-cb-dark group-hover:text-cb-blue">{c.name}</p>
                      <p className="text-xs text-cb-gray">{c.symbol}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-cb-dark">{formatCurrency(c.price)}</p>
                    <p className={`text-xs ${c.change24h >= 0 ? 'text-cb-green' : 'text-cb-red'}`}>{c.change24h >= 0 ? '+' : ''}{c.change24h.toFixed(2)}%</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
