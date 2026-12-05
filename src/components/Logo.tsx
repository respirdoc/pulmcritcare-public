import { siteConfig } from '../data/content'

const sizeClasses = {
  sm: 'h-9',
  md: 'h-10',
  lg: 'h-16',
  xl: 'h-24',
  hero: 'h-28 sm:h-32',
} as const

interface LogoProps {
  size?: keyof typeof sizeClasses
  showText?: boolean
  className?: string
}

export function Logo({ size = 'md', showText = false, className = '' }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src={`${import.meta.env.BASE_URL}logo.png`}
        alt={`${siteConfig.name} logo`}
        className={`${sizeClasses[size]} w-auto shrink-0 rounded-xl shadow-sm`}
      />
      {showText && (
        <div>
          <p className="text-lg font-semibold text-gray-900">{siteConfig.name}</p>
          <p className="hidden text-xs text-gray-500 sm:block">{siteConfig.tagline}</p>
        </div>
      )}
    </div>
  )
}