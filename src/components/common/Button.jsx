export default function Button({ children, variant = 'primary', className = '', type = 'button' }) {
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow-md',
    outline: 'border border-blue-600 bg-white text-blue-600 hover:bg-blue-50',
  }

  return <button type={type} className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${variants[variant]} ${className}`}>{children}</button>
}
