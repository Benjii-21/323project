import { useState, useMemo } from 'react'
import { cryptoData, formatCurrency } from '../data/cryptoData'
import CryptoRow from '../components/crypto/CryptoRow'
import { useApp } from '../context/AppContext'

const tabs = ['All assets', 'Watchlist', 'Top gainers', 'Top losers']

export default function Explore() {
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('All assets')
  const [sortBy, setSortBy] = useState('rank')
  const [sortDir, setSortDir] = useState('asc')
  const { watchlist } = useApp()

  const coins = useMemo(() => {
    let data = [...cryptoData]

    if (search) {
      const q = search.toLowerCase()
      data = data.filter(c => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q))
    }

    if (tab === 'Watchlist') return data.filter(c => watchlist.includes(c.id))
    if (tab === 'Top gainers') return data.filter(c => c.change24h > 0).sort((a, b) => b.change24h - a.change24h)
    if (tab === 'Top losers') return data.filter(c => c.change24h < 0).sort((a, b) => a.change24h - b.change24h)

    return data.sort((a, b) => {
      const map = { rank: [cryptoData.indexOf(a), cryptoData.indexOf(b)], price: [a.price, b.price], change24h: [a.change24h, b.change24h], marketCap: [a.marketCap, b.marketCap] }
      const [av, bv] = map[sortBy] || [0, 0]
      return sortDir === 'asc' ? av - bv : bv - av
    })
  }, [search, tab, sortBy, sortDir, watchlist])

  const handleSort = (key) => {
    if (sortBy === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortBy(key); setSortDir('asc') }
  }

  const SortArrow = ({ field }) => {
    if (sortBy !== field) return <span className="ml-1 text-gray-300">↕</span>
    return <span className="ml-1 text-cb-blue">{sortDir === 'asc' ? '↑' : '↓'}</span>
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-cb-dark">Prices</h1>
        <p className="text-cb-gray mt-1">Today's cryptocurrency prices</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {cryptoData.slice(0, 4).map(coin => (
          <div key={coin.id} className="bg-white border border-cb-border rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: coin.color }}>
                {coin.symbol.charAt(0)}
              </div>
              <span className="text-xs font-medium text-cb-gray">{coin.symbol}</span>
            </div>
            <p className="text-sm font-bold text-cb-dark">{formatCurrency(coin.price)}</p>
            <p className={`text-xs font-medium mt-0.5 ${coin.change24h >= 0 ? 'text-cb-green' : 'text-cb-red'}`}>
              {coin.change24h >= 0 ? '+' : ''}{coin.change24h.toFixed(2)}%
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative max-w-xs">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cb-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search assets..."
            className="w-full pl-9 pr-4 py-2.5 border border-cb-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cb-blue focus:border-transparent"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto">
          {tabs.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${tab === t ? 'bg-cb-dark text-white' : 'text-cb-gray hover:text-cb-dark hover:bg-cb-gray-light'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-cb-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cb-border bg-gray-50/50">
                <th className="text-left text-xs font-medium text-cb-gray uppercase tracking-wider py-3 pl-4 w-10">#</th>
                <th className="w-8" />
                <th className="text-left text-xs font-medium text-cb-gray uppercase tracking-wider py-3">Name</th>
                <th className="text-right text-xs font-medium text-cb-gray uppercase py-3 pr-4">
                  <button onClick={() => handleSort('price')} className="hover:text-cb-dark">Price <SortArrow field="price" /></button>
                </th>
                <th className="text-right text-xs font-medium text-cb-gray uppercase py-3 pr-4">
                  <button onClick={() => handleSort('change24h')} className="hover:text-cb-dark">24h <SortArrow field="change24h" /></button>
                </th>
                <th className="hidden lg:table-cell text-right text-xs font-medium text-cb-gray uppercase py-3 pr-4">
                  <button onClick={() => handleSort('marketCap')} className="hover:text-cb-dark">Mkt Cap <SortArrow field="marketCap" /></button>
                </th>
                <th className="hidden md:table-cell text-right text-xs font-medium text-cb-gray uppercase py-3 pr-4">7d</th>
                <th className="py-3 pr-4 w-24" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {coins.length > 0 ? (
                coins.map((coin, i) => <CryptoRow key={coin.id} coin={coin} rank={i + 1} />)
              ) : (
                <tr>
                  <td colSpan="8" className="py-12 text-center text-cb-gray text-sm">
                    {tab === 'Watchlist' ? 'No assets in your watchlist yet.' : `No results for "${search}"`}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-cb-gray mt-4 text-center">Prices are indicative only. Not financial advice.</p>
    </div>
  )
}
