export const cryptoData = [
  {
    id: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 67234.50,
    change24h: 2.34,
    changeAmount: 1535.20,
    marketCap: 1327000000000,
    volume24h: 28500000000,
    supply: 19700000,
    color: '#F7931A',
    description: 'Bitcoin is the first and most well-known cryptocurrency, created in 2009 by an unknown person or group using the name Satoshi Nakamoto.',
    sparkline: [62000, 63500, 61000, 64200, 65800, 64100, 66700, 67234],
  },
  {
    id: 'ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    price: 3521.80,
    change24h: 1.87,
    changeAmount: 64.70,
    marketCap: 423000000000,
    volume24h: 15200000000,
    supply: 120200000,
    color: '#627EEA',
    description: 'Ethereum is a decentralized blockchain with smart contract functionality. Ether is the native currency of the platform.',
    sparkline: [3200, 3350, 3180, 3420, 3550, 3480, 3510, 3521],
  },
  {
    id: 'solana',
    symbol: 'SOL',
    name: 'Solana',
    price: 178.45,
    change24h: 4.21,
    changeAmount: 7.20,
    marketCap: 79500000000,
    volume24h: 3800000000,
    supply: 445000000,
    color: '#9945FF',
    description: 'Solana is a high-performance blockchain for crypto apps that scale.',
    sparkline: [158, 162, 155, 169, 175, 171, 176, 178],
  },
  {
    id: 'cardano',
    symbol: 'ADA',
    name: 'Cardano',
    price: 0.6821,
    change24h: -1.23,
    changeAmount: -0.0085,
    marketCap: 24100000000,
    volume24h: 620000000,
    supply: 35300000000,
    color: '#0033AD',
    description: 'Cardano is a proof-of-stake blockchain platform focused on sustainability and scalability.',
    sparkline: [0.71, 0.69, 0.72, 0.68, 0.70, 0.69, 0.69, 0.68],
  },
  {
    id: 'polkadot',
    symbol: 'DOT',
    name: 'Polkadot',
    price: 9.87,
    change24h: -0.54,
    changeAmount: -0.054,
    marketCap: 13200000000,
    volume24h: 412000000,
    supply: 1330000000,
    color: '#E6007A',
    description: 'Polkadot connects and secures a network of specialized blockchains.',
    sparkline: [10.2, 9.9, 10.1, 9.8, 9.95, 9.9, 9.88, 9.87],
  },
  {
    id: 'avalanche',
    symbol: 'AVAX',
    name: 'Avalanche',
    price: 42.31,
    change24h: 3.15,
    changeAmount: 1.29,
    marketCap: 17400000000,
    volume24h: 890000000,
    supply: 411000000,
    color: '#E84142',
    description: 'Avalanche is an open, programmable smart contracts platform for decentralized applications.',
    sparkline: [39, 40.5, 38.8, 41.2, 43.1, 42.5, 42.8, 42.31],
  },
  {
    id: 'chainlink',
    symbol: 'LINK',
    name: 'Chainlink',
    price: 18.92,
    change24h: 2.67,
    changeAmount: 0.49,
    marketCap: 11100000000,
    volume24h: 545000000,
    supply: 587000000,
    color: '#375BD2',
    description: 'Chainlink connects smart contracts with real-world data via a decentralized oracle network.',
    sparkline: [17.8, 18.1, 17.5, 18.5, 19.2, 18.8, 19.0, 18.92],
  },
  {
    id: 'uniswap',
    symbol: 'UNI',
    name: 'Uniswap',
    price: 11.34,
    change24h: -2.18,
    changeAmount: -0.25,
    marketCap: 6800000000,
    volume24h: 298000000,
    supply: 600000000,
    color: '#FF007A',
    description: 'Uniswap is a decentralized exchange protocol built on Ethereum.',
    sparkline: [11.9, 11.6, 11.8, 11.4, 11.2, 11.35, 11.3, 11.34],
  },
  {
    id: 'litecoin',
    symbol: 'LTC',
    name: 'Litecoin',
    price: 94.23,
    change24h: 1.45,
    changeAmount: 1.35,
    marketCap: 7000000000,
    volume24h: 612000000,
    supply: 74200000,
    color: '#BFBBBB',
    description: 'Litecoin is a peer-to-peer cryptocurrency based on the Bitcoin protocol.',
    sparkline: [89, 91, 88, 92, 95, 93, 94, 94.23],
  },
  {
    id: 'stellar',
    symbol: 'XLM',
    name: 'Stellar',
    price: 0.1523,
    change24h: 0.89,
    changeAmount: 0.0013,
    marketCap: 4500000000,
    volume24h: 185000000,
    supply: 29500000000,
    color: '#14B6E7',
    description: 'Stellar is an open network for moving money across borders quickly and cheaply.',
    sparkline: [0.145, 0.148, 0.144, 0.150, 0.153, 0.151, 0.152, 0.1523],
  },
]

export const trendingAssets = cryptoData.slice(0, 6)

export const learnArticles = [
  {
    id: 1,
    title: 'What is cryptocurrency?',
    category: 'Beginner',
    readTime: '5 min read',
    description: 'Learn the basics of cryptocurrency and how it differs from traditional money.',
    icon: '₿',
    color: 'bg-orange-50',
  },
  {
    id: 2,
    title: 'How does Bitcoin work?',
    category: 'Beginner',
    readTime: '8 min read',
    description: 'Understand the technology behind Bitcoin, including blockchain and mining.',
    icon: '⛏',
    color: 'bg-yellow-50',
  },
  {
    id: 3,
    title: 'What is Ethereum?',
    category: 'Intermediate',
    readTime: '6 min read',
    description: 'Explore Ethereum, smart contracts, and decentralized applications.',
    icon: '⟠',
    color: 'bg-blue-50',
  },
  {
    id: 4,
    title: 'Crypto wallets explained',
    category: 'Beginner',
    readTime: '5 min read',
    description: 'Learn about hot wallets, cold wallets, and how to keep your crypto safe.',
    icon: '👛',
    color: 'bg-purple-50',
  },
  {
    id: 5,
    title: 'DeFi: Decentralized Finance',
    category: 'Advanced',
    readTime: '10 min read',
    description: 'Discover how DeFi is reshaping traditional financial systems.',
    icon: '🏦',
    color: 'bg-green-50',
  },
  {
    id: 6,
    title: 'NFTs: Non-Fungible Tokens',
    category: 'Intermediate',
    readTime: '7 min read',
    description: 'Understand what NFTs are and why they have value.',
    icon: '🎨',
    color: 'bg-pink-50',
  },
]

export const formatCurrency = (val, compact = false) => {
  if (compact) {
    if (val >= 1e12) return `$${(val / 1e12).toFixed(2)}T`
    if (val >= 1e9) return `$${(val / 1e9).toFixed(2)}B`
    if (val >= 1e6) return `$${(val / 1e6).toFixed(2)}M`
  }
  if (val < 1) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 4, maximumFractionDigits: 4 }).format(val)
  }
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(val)
}

export const formatNumber = (val, compact = false) => {
  if (compact) {
    if (val >= 1e12) return `${(val / 1e12).toFixed(2)}T`
    if (val >= 1e9) return `${(val / 1e9).toFixed(2)}B`
    if (val >= 1e6) return `${(val / 1e6).toFixed(2)}M`
  }
  return new Intl.NumberFormat('en-US').format(val)
}
