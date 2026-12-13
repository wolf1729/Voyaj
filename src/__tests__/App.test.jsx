import { Children, isValidElement } from 'react'
import { render, screen } from '@testing-library/react'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Home from '@/app/page'
import RootLayout, { metadata } from '@/app/layout'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

jest.mock('@vercel/analytics/next', () => ({
  Analytics: () => <div data-testid="analytics" />,
}))

jest.mock('@vercel/speed-insights/next', () => ({
  SpeedInsights: () => <div data-testid="speed-insights" />,
}))

// Collects the component types in a React element tree without rendering <html>.
function typesIn(element, found = []) {
  if (!isValidElement(element)) return found
  found.push(element.type)
  Children.forEach(element.props.children, (child) => typesIn(child, found))
  return found
}

describe('RootLayout', () => {
  const html = RootLayout({ children: <div data-testid="child" /> })

  it('puts both font variables on <html>', () => {
    expect(html.props.className).toContain('font-fraunces')
    expect(html.props.className).toContain('font-work-sans')
  })

  it('keeps smooth scrolling for #links but jumps instantly between pages', () => {
    expect(html.props['data-scroll-behavior']).toBe('smooth')
  })

  it('shows the header and footer on every page', () => {
    const types = typesIn(html)
    expect(types).toContain(Header)
    expect(types).toContain(Footer)
  })

  it('mounts Vercel Analytics and Speed Insights exactly once across the site', () => {
    const types = typesIn(html)
    expect(types.filter(type => type === Analytics)).toHaveLength(1)
    expect(types.filter(type => type === SpeedInsights)).toHaveLength(1)
  })

  it('uses the waitlist page title', () => {
    expect(metadata.title).toBe('Voyaj — Join the waitlist')
  })
})

describe('Home page', () => {
  it('renders every section in order', () => {
    render(<Home />)

    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Change your saved reels into booked trips.'
    )
    expect(headings).toEqual([
      'Plan a trip in three steps',
      'All the parts of your trip are in one plan',
      'Plan and book in one app.',
      'Get a place on the waitlist',
      'Questions and answers',
    ])
  })

  it('has the sections that the header links to', () => {
    render(<Home />)
    for (const id of ['top', 'how', 'booking', 'waitlist', 'faq']) {
      expect(document.getElementById(id)).not.toBeNull()
    }
  })

  it('shows both waitlist forms', () => {
    render(<Home />)
    expect(screen.getByLabelText('Your email address')).toBeInTheDocument()
    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
    expect(screen.getByLabelText(/Your first destination/)).toBeInTheDocument()
  })
})
