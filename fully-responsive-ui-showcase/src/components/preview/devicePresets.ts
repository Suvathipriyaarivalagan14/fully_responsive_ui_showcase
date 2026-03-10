export type DeviceMode = 'auto' | 'mobile' | 'tablet' | 'laptop' | 'desktop'

export const devicePresets: Record<Exclude<DeviceMode, 'auto'>, { label: string; width: number }> = {
  mobile: { label: 'Mobile', width: 390 },
  tablet: { label: 'Tablet', width: 768 },
  laptop: { label: 'Laptop', width: 1024 },
  desktop: { label: 'Desktop', width: 1200 },
}
