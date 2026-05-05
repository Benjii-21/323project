import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUser] = useState(null)
  const [watchlist, setWatchlist] = useState(['bitcoin', 'ethereum', 'solana'])
  const [portfolio] = useState({
    totalValue: 12450.32,
    change24h: 2.34,
    holdings: [
      { id: 'bitcoin', amount: 0.12, avgBuyPrice: 52000 },
      { id: 'ethereum', amount: 1.5, avgBuyPrice: 3100 },
      { id: 'solana', amount: 10, avgBuyPrice: 145 },
    ],
  })

  const toggleWatchlist = (id) => {
    setWatchlist(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const signIn = (email) => {
    setUser({ email, name: email.split('@')[0] })
    return true
  }

  const signUp = (email, name) => {
    setUser({ email, name })
    return true
  }

  const signOut = () => setUser(null)

  return (
    <AppContext.Provider value={{ user, watchlist, portfolio, toggleWatchlist, signIn, signUp, signOut }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be inside AppProvider')
  return ctx
}
