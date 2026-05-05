export default function Input({ label, type = 'text', placeholder, value, onChange, error, helperText, required, disabled, leftIcon, rightElement, className = '', id }) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-cb-dark mb-1.5">
          {label}{required && <span className="text-cb-red ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {leftIcon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-cb-gray">{leftIcon}</div>}
        <input
          id={inputId}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={`input-field ${leftIcon ? 'pl-10' : ''} ${rightElement ? 'pr-12' : ''} ${error ? 'border-cb-red focus:ring-cb-red' : ''} ${disabled ? 'opacity-60 cursor-not-allowed bg-gray-50' : ''}`}
        />
        {rightElement && <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightElement}</div>}
      </div>
      {error && <p className="mt-1.5 text-xs text-cb-red">{error}</p>}
      {helperText && !error && <p className="mt-1.5 text-xs text-cb-gray">{helperText}</p>}
    </div>
  )
}
