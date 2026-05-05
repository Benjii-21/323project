import { useState } from 'react'
import { learnArticles } from '../data/cryptoData'

const cats = ['All', 'Beginner', 'Intermediate', 'Advanced']

function ArticleCard({ article }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="card group">
      <div className={`${article.color} w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4`}>{article.icon}</div>
      <div className="flex items-center gap-2 mb-2">
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
          article.category === 'Beginner' ? 'bg-green-100 text-green-700' :
          article.category === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
          'bg-red-100 text-red-700'
        }`}>{article.category}</span>
        <span className="text-xs text-cb-gray">{article.readTime}</span>
      </div>
      <h3 className="text-base font-semibold text-cb-dark mb-2 group-hover:text-cb-blue transition-colors">{article.title}</h3>
      <p className="text-sm text-cb-gray leading-relaxed mb-4">{article.description}</p>
      <button
        onClick={() => setOpen(!open)}
        className="text-sm font-medium text-cb-blue hover:text-cb-blue-dark flex items-center gap-1"
      >
        {open ? 'Close' : 'Read article'}
        <svg className={`w-4 h-4 transition-transform ${open ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
      {open && (
        <div className="mt-4 pt-4 border-t border-cb-border text-sm text-cb-gray leading-relaxed animate-fade-in">
          <p>Cryptocurrency is a digital or virtual currency that uses cryptography for security. Unlike traditional currencies, cryptocurrencies operate on decentralized networks based on blockchain technology.</p>
          <p className="mt-3">The most important thing to understand is that all crypto investments carry risk. Never invest more than you can afford to lose, and always do your own research before investing.</p>
        </div>
      )}
    </div>
  )
}

function Quiz() {
  const [q, setQ] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const questions = [
    { q: 'What does "blockchain" refer to?', options: ['A type of cryptocurrency', 'A distributed ledger of transactions', 'A crypto wallet', 'A mining algorithm'], answer: 1 },
    { q: 'Bitcoin was created by:', options: ['Vitalik Buterin', 'Elon Musk', 'Satoshi Nakamoto', 'Charlie Lee'], answer: 2 },
    { q: 'What is a "private key"?', options: ['Your exchange password', 'A secret code to access your wallet', 'A type of coin', 'A government ID'], answer: 1 },
  ]

  const pick = (idx) => {
    setSelected(idx)
    if (idx === questions[q].answer) setScore(s => s + 1)
    setTimeout(() => {
      if (q < questions.length - 1) { setQ(n => n + 1); setSelected(null) }
      else setDone(true)
    }, 800)
  }

  if (done) return (
    <div className="text-center py-8">
      <div className="w-16 h-16 bg-cb-blue rounded-full flex items-center justify-center mx-auto mb-4">
        <span className="text-2xl">🎉</span>
      </div>
      <h3 className="text-xl font-bold text-cb-dark mb-2">Score: {score}/{questions.length}</h3>
      <p className="text-cb-gray mb-4">{score === questions.length ? 'Perfect!' : score >= 2 ? 'Great job!' : 'Keep studying!'}</p>
      <button onClick={() => { setQ(0); setScore(0); setSelected(null); setDone(false) }} className="btn-primary">Try again</button>
    </div>
  )

  const cur = questions[q]

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-cb-gray">Question {q + 1} of {questions.length}</span>
        <span className="text-sm font-medium text-cb-blue">Score: {score}</span>
      </div>
      <div className="bg-cb-gray-light rounded-full h-2 mb-6">
        <div className="bg-cb-blue h-2 rounded-full transition-all" style={{ width: `${(q / questions.length) * 100}%` }} />
      </div>
      <h3 className="text-base font-semibold text-cb-dark mb-4">{cur.q}</h3>
      <div className="space-y-2">
        {cur.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => selected === null && pick(i)}
            disabled={selected !== null}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium border transition-all ${
              selected === null ? 'border-cb-border hover:border-cb-blue hover:bg-cb-blue-light text-cb-dark' :
              selected === i ? i === cur.answer ? 'border-cb-green bg-green-50 text-cb-green' : 'border-cb-red bg-red-50 text-cb-red' :
              i === cur.answer ? 'border-cb-green bg-green-50 text-cb-green' : 'border-cb-border text-cb-gray opacity-60'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Learn() {
  const [cat, setCat] = useState('All')
  const filtered = learnArticles.filter(a => cat === 'All' || a.category === cat)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-cb-dark">Learn</h1>
        <p className="text-lg text-cb-gray mt-1">Understand crypto and how to get started</p>
      </div>

      <div className="bg-gradient-to-r from-cb-dark to-gray-800 rounded-2xl p-8 mb-10 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-cb-blue opacity-10 rounded-full blur-3xl" />
        <div className="relative">
          <span className="text-xs font-semibold text-blue-300 uppercase tracking-wider">New to crypto?</span>
          <h2 className="text-2xl font-bold text-white mt-2 mb-3">Start with the basics</h2>
          <p className="text-gray-300 text-sm max-w-md mb-5">Learn everything about cryptocurrency, blockchain technology, and how to invest safely.</p>
          <button className="bg-white text-cb-dark font-semibold px-6 py-3 rounded-full text-sm hover:bg-gray-100 transition-colors">Start learning</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            {cats.map(c => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${cat === c ? 'bg-cb-dark text-white' : 'text-cb-gray hover:text-cb-dark hover:bg-cb-gray-light'}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filtered.map(a => <ArticleCard key={a.id} article={a} />)}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-cb-border rounded-2xl p-6">
            <h3 className="text-base font-semibold text-cb-dark mb-1">Test your knowledge</h3>
            <p className="text-xs text-cb-gray mb-5">Quick quiz to test what you know about crypto</p>
            <Quiz />
          </div>

          <div className="bg-white border border-cb-border rounded-2xl p-6">
            <h3 className="text-base font-semibold text-cb-dark mb-4">Did you know?</h3>
            <div className="space-y-4">
              {[
                { fact: 'Bitcoin was created in 2009', detail: 'By an anonymous person or group called Satoshi Nakamoto.' },
                { fact: 'Only 21M Bitcoin will ever exist', detail: 'This fixed supply is what makes Bitcoin scarce and valuable.' },
                { fact: 'Ethereum has smart contracts', detail: 'Self-executing code that runs automatically on the blockchain.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-6 h-6 bg-cb-blue-light rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-cb-blue text-xs font-bold">{i + 1}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-cb-dark">{item.fact}</p>
                    <p className="text-xs text-cb-gray mt-0.5">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
