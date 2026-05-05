export default function Card({ children, className = '', hover = true, padding = 'normal', onClick }) {
  const p = { none: '', sm: 'p-4', normal: 'p-6', lg: 'p-8' }

  return (
    <div
      onClick={onClick}
      className={`bg-white border border-cb-border rounded-2xl shadow-sm ${hover ? 'hover:shadow-md hover:border-gray-300 transition-all duration-200' : ''} ${p[padding]} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
