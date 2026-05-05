import { Link } from 'react-router-dom'

const cols = {
  Products: [
    { label: 'Buy & Sell', to: '/explore' },
    { label: 'Crypto Card', to: '#' },
    { label: 'Advanced Trade', to: '#' },
    { label: 'Prime Access', to: '#' },
    { label: 'Crypto Wallet', to: '#' },
  ],
  Learn: [
    { label: 'What is Bitcoin?', to: '/learn' },
    { label: 'What is Ethereum?', to: '/learn' },
    { label: 'What is DeFi?', to: '/learn' },
    { label: 'Crypto basics', to: '/learn' },
    { label: 'Tips & tutorials', to: '/learn' },
  ],
  Company: [
    { label: 'About', to: '#' },
    { label: 'Careers', to: '#' },
    { label: 'Blog', to: '#' },
    { label: 'Press', to: '#' },
  ],
  Support: [
    { label: 'Help center', to: '#' },
    { label: 'Contact us', to: '#' },
    { label: 'Create account', to: '/signup' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-white border-t border-cb-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {Object.entries(cols).map(([cat, links]) => (
            <div key={cat}>
              <h3 className="text-xs font-semibold text-cb-dark uppercase tracking-wider mb-4">{cat}</h3>
              <ul className="space-y-3">
                {links.map(l => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-cb-gray hover:text-cb-dark transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="py-6 border-t border-cb-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-cb-blue rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">₿</span>
            </div>
            <span className="text-sm font-semibold text-cb-dark">Crypto App</span>
            <span className="text-sm text-cb-gray ml-2">© {new Date().getFullYear()} Crypto App. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Cookie policy'].map(l => (
              <Link key={l} to="#" className="text-sm text-cb-gray hover:text-cb-dark transition-colors">{l}</Link>
            ))}
          </div>
        </div>
        <div className="pb-6 text-center">
          <p className="text-xs text-cb-gray">
            Demo project disclaimer: do not enter real personal information on this site.
          </p>
        </div>
      </div>
    </footer>
  )
}
