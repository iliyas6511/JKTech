import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

export default function SectionHeader({ badge, title, highlight, subtitle, center = true, light = false }) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''}`}>
      {badge && (
        <span className="inline-block bg-blue-100 text-[#283890] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
          {badge}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl font-extrabold leading-tight mb-4 ${light ? 'text-white' : 'text-[#0F1629]'}`}>
        {title}{' '}
        {highlight && <span className="text-[#D94441]">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className={`text-lg max-w-2xl leading-relaxed ${center ? 'mx-auto' : ''} ${light ? 'text-gray-300' : 'text-gray-500'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

export function CTAButton({ to, children, variant = 'primary', className = '' }) {
  const base = 'inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200'
  const variants = {
    primary: 'bg-[#283890] text-white hover:bg-[#1e2d78] shadow-lg shadow-blue-900/20',
    secondary: 'bg-[#D94441] text-white hover:bg-[#b03330] shadow-lg shadow-red-900/20',
    outline: 'border-2 border-[#283890] text-[#283890] hover:bg-[#283890] hover:text-white',
    outlineLight: 'border-2 border-white text-white hover:bg-white hover:text-[#283890]',
    green: 'bg-[#256B5E] text-white hover:bg-[#1a4f45] shadow-lg shadow-green-900/20',
  }
  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      <FiArrowRight />
    </Link>
  )
}

export function StatCard({ value, label, icon: Icon, color = 'blue' }) {
  const colors = {
    blue: 'bg-blue-50 text-[#283890]',
    red: 'bg-red-50 text-[#D94441]',
    green: 'bg-green-50 text-[#256B5E]',
    dark: 'bg-gray-100 text-gray-700',
  }
  return (
    <div className="text-center">
      {Icon && (
        <div className={`w-14 h-14 ${colors[color]} rounded-2xl flex items-center justify-center mx-auto mb-3`}>
          <Icon size={28} />
        </div>
      )}
      <div className="text-3xl font-extrabold text-[#283890] mb-1">{value}</div>
      <div className="text-gray-500 text-sm font-medium">{label}</div>
    </div>
  )
}
