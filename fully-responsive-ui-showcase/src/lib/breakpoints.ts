export const breakpointPixels = {
  mobileMax: 480,
  tabletMax: 768,
  laptopMax: 1024,
  desktopMin: 1025,
} as const

export type BreakpointName = 'mobile' | 'tablet' | 'laptop' | 'desktop'

export function getBreakpointName(viewportWidth: number): BreakpointName {
  if (viewportWidth <= breakpointPixels.mobileMax) return 'mobile'
  if (viewportWidth <= breakpointPixels.tabletMax) return 'tablet'
  if (viewportWidth <= breakpointPixels.laptopMax) return 'laptop'
  return 'desktop'
}

export const breakpointLabels: Record<BreakpointName, string> = {
  mobile: '≤ 480px',
  tablet: '481px – 768px',
  laptop: '769px – 1024px',
  desktop: '≥ 1025px',
}
