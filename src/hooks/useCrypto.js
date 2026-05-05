import { useState, useEffect, useCallback } from 'react'
import { cryptoData } from '../data/cryptoData'

export function useCryptoPrices(interval = 5000) {
  const [prices, setPrices] = useState(() =>
    cryptoData.reduce((acc, c) => {
      acc[c.id] = { price: c.price, change24h: c.change24h, direction: null }
      return acc
    }, {})
  )

  const tick = useCallback(() => {
    setPrices(prev => {
      const next = { ...prev }
      const toUpdate = [...cryptoData].sort(() => Math.random() - 0.5).slice(0, Math.floor(Math.random() * 3) + 1)
      toUpdate.forEach(coin => {
        const cur = next[coin.id].price
        const delta = cur * (Math.random() * 0.004 - 0.002)
        const newPrice = Math.max(cur + delta, 0.0001)
        next[coin.id] = {
          price: parseFloat(newPrice.toFixed(newPrice < 1 ? 4 : 2)),
          change24h: next[coin.id].change24h + (Math.random() - 0.5) * 0.05,
          direction: newPrice > cur ? 'up' : 'down',
        }
      })
      return next
    })
  }, [])

  useEffect(() => {
    const id = setInterval(tick, interval)
    return () => clearInterval(id)
  }, [tick, interval])

  return prices
}

export function useWatchlist(initial = []) {
  const [list, setList] = useState(initial)

  return {
    watchlist: list,
    toggle: (id) => setList(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]),
    isWatched: (id) => list.includes(id),
  }
}
