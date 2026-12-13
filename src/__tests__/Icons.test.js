import { existsSync } from 'node:fs'
import path from 'node:path'
import manifest from '@/app/manifest'
import { viewport } from '@/app/layout'

// layout.js imports these ESM-only packages; the test only needs its `viewport` export.
jest.mock('@vercel/analytics/next', () => ({ Analytics: () => null }))
jest.mock('@vercel/speed-insights/next', () => ({ SpeedInsights: () => null }))

const root = path.join(__dirname, '..', '..')

describe('app icons', () => {
  it('has the favicon, SVG icon and Apple icon where Next.js looks for them', () => {
    for (const file of ['favicon.ico', 'icon.svg', 'apple-icon.png']) {
      expect(existsSync(path.join(root, 'src', 'app', file))).toBe(true)
    }
  })

  it('lists manifest icons that exist in public/', () => {
    const { icons } = manifest()
    expect(icons.map((icon) => icon.src)).toEqual(['/icon-192.png', '/icon-512.png', '/icon-maskable-512.png'])
    for (const icon of icons) {
      expect(existsSync(path.join(root, 'public', icon.src))).toBe(true)
    }
    expect(icons.find((icon) => icon.purpose === 'maskable')).toBeDefined()
  })

  it('uses the icon colours for the browser bar and the install screen', () => {
    expect(viewport.themeColor).toBe('#0F5257')
    expect(manifest()).toMatchObject({ theme_color: '#0F5257', background_color: '#F5ECD7', start_url: '/' })
  })
})
