import { useState } from 'react'
import { Link } from 'react-router-dom'
import { cryptoData, trendingAssets, formatCurrency } from '../data/cryptoData'
import CryptoCard from '../components/crypto/CryptoCard'
import CryptoRow from '../components/crypto/CryptoRow'

function PriceTicker() {
  return (
    <div className="flex items-center gap-6 overflow-hidden">
      {cryptoData.slice(0, 5).map(coin => (
        <div key={coin.id} className="flex items-center gap-2 flex-shrink-0">
          <div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: coin.color }}>
            {coin.symbol.charAt(0)}
          </div>
          <span className="text-sm font-medium text-white">{coin.symbol}</span>
          <span className="text-sm text-white/80">{formatCurrency(coin.price)}</span>
          <span className={`text-xs font-medium ${coin.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {coin.change24h >= 0 ? '+' : ''}{coin.change24h.toFixed(2)}%
          </span>
        </div>
      ))}
    </div>
  )
}

export default function Home() {
  const [email, setEmail] = useState('')

  return (
    <div className="animate-fade-in">
      <section className="relative bg-cb-dark overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cb-dark via-gray-900 to-blue-950 opacity-90" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cb-blue opacity-10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600 opacity-10 rounded-full blur-3xl" />

        <div className="relative bg-white/5 border-b border-white/10 py-3 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <PriceTicker />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              The most trusted place to
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200"> buy and sell crypto</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Easily buy, sell, and manage hundreds of cryptocurrencies in this student demo platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-lg">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-cb-blue transition-all"
              />
              <Link to="/signup" className="bg-cb-blue hover:bg-cb-blue-dark text-white font-semibold px-6 py-3.5 rounded-full text-sm transition-all text-center flex-shrink-0">
                Get started
              </Link>
            </div>
            <p className="text-xs text-gray-500 mt-3">By creating an account, you agree to our Terms and Privacy Policy.</p>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-cb-border py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { val: '100M+', label: 'Verified users' },
              { val: '100+', label: 'Countries supported' },
              { val: '$330B', label: 'Assets on platform' },
              { val: '#1', label: 'In the App Store' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-cb-dark">{s.val}</p>
                <p className="text-sm text-cb-gray mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-cb-dark">Today's prices</h2>
              <p className="text-sm text-cb-gray mt-1">Top trending cryptocurrencies</p>
            </div>
            <Link to="/explore" className="text-sm font-medium text-cb-blue hover:text-cb-blue-dark flex items-center gap-1">
              See all
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trendingAssets.map(coin => <CryptoCard key={coin.id} coin={coin} />)}
          </div>
        </div>
      </section>

      <section className="py-16 bg-cb-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-cb-dark mb-4">Why choose this crypto app?</h2>
            <p className="text-lg text-cb-gray max-w-2xl mx-auto">The most trusted crypto platform with industry-leading security.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🔒', title: 'Secure storage', desc: '98% of customer funds stored offline in cold wallets. Protected by industry-leading security.' },
              { icon: '📱', title: 'Easy to use', desc: 'Buy and sell crypto in seconds with our intuitive app. Perfect for beginners and experts.' },
              { icon: '💰', title: 'Earn rewards', desc: 'Earn up to 5% APY on select cryptocurrencies while you hold.' },
            ].map(f => (
              <div key={f.title} className="text-center p-6">
                <div className="w-14 h-14 bg-cb-blue-light rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{f.icon}</span>
                </div>
                <h3 className="text-lg font-semibold text-cb-dark mb-2">{f.title}</h3>
                <p className="text-sm text-cb-gray leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-cb-dark">Market overview</h2>
            <Link to="/explore" className="btn-primary py-2">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-cb-border">
                  <th className="text-left text-xs font-medium text-cb-gray uppercase tracking-wider pb-3 pl-4 w-10">#</th>
                  <th className="w-8" />
                  <th className="text-left text-xs font-medium text-cb-gray uppercase tracking-wider pb-3">Name</th>
                  <th className="text-right text-xs font-medium text-cb-gray uppercase tracking-wider pb-3 pr-4">Price</th>
                  <th className="text-right text-xs font-medium text-cb-gray uppercase tracking-wider pb-3 pr-4">24h</th>
                  <th className="hidden lg:table-cell text-right text-xs font-medium text-cb-gray uppercase tracking-wider pb-3 pr-4">Market Cap</th>
                  <th className="hidden md:table-cell text-right text-xs font-medium text-cb-gray uppercase tracking-wider pb-3 pr-4">7d</th>
                  <th className="pb-3 pr-4 w-24" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {cryptoData.slice(0, 8).map((coin, i) => <CryptoRow key={coin.id} coin={coin} rank={i + 1} />)}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-cb-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-cb-dark mb-12 text-center">Explore Demo Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <img src="/company_upsell.png" alt="Enterprise Crypto Suite" className="w-full h-48 object-cover" />
              <div className="p-4 bg-white">
                <h3 className="text-lg font-bold text-cb-dark mb-2">Enterprise Crypto Suite</h3>
                <p className="text-sm text-cb-gray mb-4">Institutional-grade solutions for businesses.</p>
                <Link to="#" className="text-cb-blue hover:text-cb-blue-dark font-semibold text-sm">Learn more →</Link>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <img src="/institutions_upsell.png" alt="Institutional Access" className="w-full h-48 object-cover" />
              <div className="p-4 bg-white">
                <h3 className="text-lg font-bold text-cb-dark mb-2">Institutional Access</h3>
                <p className="text-sm text-cb-gray mb-4">Secure custody and trading for institutions.</p>
                <Link to="#" className="text-cb-blue hover:text-cb-blue-dark font-semibold text-sm">Learn more →</Link>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <img src="/navigation-upsell.png" alt="Crypto Commerce" className="w-full h-48 object-cover" />
              <div className="p-4 bg-white">
                <h3 className="text-lg font-bold text-cb-dark mb-2">Crypto Commerce</h3>
                <p className="text-sm text-cb-gray mb-4">Accept crypto payments seamlessly.</p>
                <Link to="#" className="text-cb-blue hover:text-cb-blue-dark font-semibold text-sm">Learn more →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-cb-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-cb-dark mb-4">On-Chain Payment Protocol</h2>
              <p className="text-lg text-cb-gray mb-6 leading-relaxed">Experience the future of blockchain-based payments. Our on-chain protocol enables fast, secure, and transparent transactions across the globe.</p>
              <Link to="#" className="btn-primary inline-block">Discover more</Link>
            </div>
            <div className="rounded-lg overflow-hidden">
              <img src="/onchain_payment_protocol.png" alt="On-Chain Payment Protocol" className="w-full h-80 object-cover rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-cb-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Start your crypto journey today</h2>
          <p className="text-lg text-blue-100 mb-8 max-w-xl mx-auto">Use this demo to explore crypto features and interfaces safely.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup" className="bg-white text-cb-blue hover:bg-blue-50 font-semibold px-8 py-4 rounded-full text-sm transition-all">
              Create free account
            </Link>
            <Link to="/learn" className="border border-white/40 text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-full text-sm transition-all">
              Learn about crypto
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
