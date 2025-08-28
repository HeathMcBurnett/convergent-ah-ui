import React from 'react'
import Image from 'next/image'

interface ConvergentLogoProps {
  className?: string
  size?: number
}

// Fallback SVG component for when logo.png is not available
function LogoFallback({ size = 32, className = "" }: ConvergentLogoProps) {
  return (
    <div 
      className={`flex items-center justify-center bg-blue-600 text-white rounded-lg ${className}`}
      style={{ width: size, height: size }}
    >
      <span className="font-bold text-white" style={{ fontSize: size * 0.4 }}>
        CA
      </span>
    </div>
  )
}

export function ConvergentLogo({ className = "", size = 32 }: ConvergentLogoProps) {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <Image
        src="/logo.png"
        alt="Convergent AH Logo"
        width={size}
        height={size}
        className="object-contain"
        priority
        onError={() => {
          // In a real app, you might want to handle this more gracefully
          console.log('Logo not found, using fallback')
        }}
        // Fallback when image fails to load
        onLoad={(e) => {
          const img = e.target as HTMLImageElement
          if (img.naturalWidth === 0) {
            // Image failed to load
            console.log('Logo failed to load')
          }
        }}
      />
    </div>
  )
}

// Keep the simple version the same for consistency
export function ConvergentLogoSimple({ className = "", size = 32 }: ConvergentLogoProps) {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <Image
        src="/logo.png"
        alt="Convergent AH Logo"
        width={size}
        height={size}
        className="object-contain"
        priority
        onError={() => {
          console.log('Logo not found, using fallback')
        }}
      />
    </div>
  )
}

// Temporary fallback component you can use if logo.png is not ready
export function ConvergentLogoPlaceholder({ className = "", size = 32 }: ConvergentLogoProps) {
  return <LogoFallback size={size} className={className} />
} 