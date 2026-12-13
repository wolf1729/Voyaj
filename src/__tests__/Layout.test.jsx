import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

describe('Header', () => {
  it('renders the logo, the section links and the waitlist button', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: 'Voyaj' })).toHaveAttribute('href', '/#top')
    const nav = screen.getByRole('navigation', { name: 'Sections' })
    expect(within(nav).getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual(['/#how', '/#booking', '/#faq'])
    expect(screen.getByRole('link', { name: 'Join the waitlist' })).toHaveAttribute('href', '/#waitlist')
  })
})

describe('Mobile menu', () => {
  const menuButton = () => screen.getByRole('button', { name: 'Open menu' })
  const menu = () => document.getElementById('mobile-menu')

  async function openMenu() {
    const user = userEvent.setup()
    render(<Header />)
    await user.click(menuButton())
    return user
  }

  it('starts closed', () => {
    render(<Header />)
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false')
    expect(menu()).not.toHaveAttribute('open')
  })

  it('opens a sidebar with the section links and the waitlist button', async () => {
    await openMenu()

    expect(menuButton()).toHaveAttribute('aria-expanded', 'true')
    expect(menu()).toHaveAttribute('open')
    const sidebar = within(menu())
    expect(within(sidebar.getByRole('navigation', { name: 'Sections' })).getAllByRole('link').map((a) => a.getAttribute('href')))
      .toEqual(['/#how', '/#booking', '/#faq'])
    expect(sidebar.getByRole('link', { name: 'Join the waitlist' })).toHaveAttribute('href', '/#waitlist')
  })

  it('closes when a link is chosen', async () => {
    const user = await openMenu()
    await user.click(within(menu()).getByRole('link', { name: /Questions/ }))

    expect(menu()).not.toHaveAttribute('open')
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes with the close button', async () => {
    const user = await openMenu()
    await user.click(within(menu()).getByRole('button', { name: 'Close menu' }))
    expect(menu()).not.toHaveAttribute('open')
  })

  it('closes on a click outside the panel, but not inside it', async () => {
    const user = await openMenu()

    await user.click(within(menu()).getByText('The easy way to plan your next trip.'))
    expect(menu()).toHaveAttribute('open')

    await user.click(menu())
    expect(menu()).not.toHaveAttribute('open')
  })

  it('closes when the screen becomes wide enough for the inline links', async () => {
    await openMenu()
    const query = window.matchMedia.mock.results.at(-1).value
    const [, onChange] = query.addEventListener.mock.calls.find(([type]) => type === 'change')

    act(() => onChange({ matches: true }))
    expect(menu()).not.toHaveAttribute('open')
  })
})

describe('Footer', () => {
  it('links the contact email and the legal pages', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: 'support@voyaj.xyz' })).toHaveAttribute('href', 'mailto:support@voyaj.xyz')
    expect(screen.getByRole('link', { name: 'Privacy policy' })).toHaveAttribute('href', '/privacy')
    expect(screen.getByRole('link', { name: 'Terms of use' })).toHaveAttribute('href', '/terms')
    expect(screen.queryByText(/Instagram|\[@HANDLE\]|\[CONTACT EMAIL\]/)).not.toBeInTheDocument()
    expect(screen.getByText('© 2026 Voyaj')).toBeInTheDocument()
  })
})
