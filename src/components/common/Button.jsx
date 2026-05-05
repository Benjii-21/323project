export default function Button({ children, variant = 'primary', size = 'md', disabled, loading, onClick, type = 'button', className = '', fullWidth }) {
  const base = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'

  const variants = {
    primary: 'bg-cb-blue hover:bg-cb-blue-dark text-white focus:ring-cb-blue',
    secondary: 'bg-transparent border border-cb-dark text-cb-dark hover:bg-cb-gray-light focus:ring-cb-dark',
    ghost: 'bg-transparent text-cb-blue hover:bg-cb-blue-light focus:ring-cb-blue',
    danger: 'bg-cb-red hover:bg-red-600 text-white focus:ring-cb-red',
  }

  const sizes = {
    sm: 'text-xs px-4 py-2',
    md: 'text-sm px-6 py-3',
    lg: 'text-base px-8 py-4',
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${disabled || loading ? 'opacity-60 cursor-not-allowed' : ''} ${className}`}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  )
}
