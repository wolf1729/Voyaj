import { render, screen } from '@testing-library/react'
import Steps from '@/components/sections/Steps'
import Features from '@/components/sections/Features'
import Booking from '@/components/sections/Booking'
import Faq from '@/components/sections/Faq'

describe('Steps', () => {
  it('lists the three steps in order', () => {
    render(<Steps />)
    const items = screen.getAllByRole('listitem')
    expect(items.map((li) => li.querySelector('h3').textContent)).toEqual([
      'Share the reel',
      'Get a plan for each day',
      'Book and travel together',
    ])
    expect(screen.getByText('Share a reel. Voyaj adds the place to your trip.')).toBeInTheDocument()
  })
})

describe('Features', () => {
  it('lists the six features', () => {
    render(<Features />)
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Reel to Reality',
      'Correct times for each day',
      'See each day on a map',
      'Plan with friends',
      'Travel together',
      'Your budget and your pace',
    ])
  })
})

describe('Booking', () => {
  it('lists what is in the first version and hides the example screen from screen readers', () => {
    render(<Booking />)
    expect(screen.getByText('Fares for each day of your plan')).toBeInTheDocument()
    expect(screen.getByText('All tickets stay with the trip')).toBeInTheDocument()
    expect(screen.getByText('Your group sees what is booked')).toBeInTheDocument()
    expect(screen.getByText('Bengaluru → Osaka').closest('[aria-hidden="true"]')).not.toBeNull()
  })
})

describe('Faq', () => {
  it('uses <details> and opens only the first question', () => {
    const { container } = render(<Faq />)
    const details = container.querySelectorAll('details')
    expect(details).toHaveLength(5)
    expect(details[0]).toHaveAttribute('open')
    expect([...details].slice(1).some((d) => d.hasAttribute('open'))).toBe(false)
    expect(screen.getByText('Soon. Android first, then iOS. We will send you an email when it is available.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'privacy policy' })).toHaveAttribute('href', '/privacy')
  })

  it('groups the questions so that only one can be open at a time', () => {
    const { container } = render(<Faq />)
    for (const details of container.querySelectorAll('details')) {
      expect(details).toHaveAttribute('name', 'faq')
    }
  })
})
