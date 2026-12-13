import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import HeroSignup from '@/components/waitlist/HeroSignup'
import WaitlistCardForm from '@/components/waitlist/WaitlistCardForm'
import { WaitlistProvider, useWaitlist } from '@/components/waitlist/WaitlistProvider'
import { WAITLIST_MESSAGES } from '@/components/waitlist/useWaitlistSignup'

function renderForms() {
  return render(
    <WaitlistProvider>
      <section data-testid="hero">
        <HeroSignup />
      </section>
      <section data-testid="card">
        <WaitlistCardForm />
      </section>
    </WaitlistProvider>
  )
}

const ok = () => Promise.resolve({ ok: true, status: 200 })
const sentBody = () => JSON.parse(global.fetch.mock.calls[0][1].body)

beforeEach(() => {
  process.env.NEXT_PUBLIC_API_URL = 'http://api.test'
  global.fetch = jest.fn(ok)
})

describe('client-side validation', () => {
  it('asks for an email when the field is empty, without sending', async () => {
    const user = userEvent.setup()
    renderForms()

    await user.click(screen.getAllByRole('button', { name: 'Join the waitlist' })[0])

    expect(screen.getByText(WAITLIST_MESSAGES.empty)).toBeInTheDocument()
    expect(screen.getByLabelText('Your email address')).toHaveAttribute('aria-invalid', 'true')
    expect(global.fetch).not.toHaveBeenCalled()
  })

  it('rejects an invalid email and links the message to the field', async () => {
    const user = userEvent.setup()
    renderForms()
    const input = screen.getByLabelText('Email address')

    await user.type(input, 'traveller@mail')
    await user.click(screen.getAllByRole('button', { name: 'Join the waitlist' })[1])

    const message = screen.getByText(WAITLIST_MESSAGES.invalid)
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('aria-describedby', message.id)
    expect(global.fetch).not.toHaveBeenCalled()
  })

  it('removes the error when the email is changed', async () => {
    const user = userEvent.setup()
    renderForms()
    const input = screen.getByLabelText('Your email address')

    await user.click(screen.getAllByRole('button', { name: 'Join the waitlist' })[0])
    await user.type(input, 'm')

    expect(screen.queryByText(WAITLIST_MESSAGES.empty)).not.toBeInTheDocument()
    expect(input).not.toHaveAttribute('aria-invalid')
  })
})

describe('sending', () => {
  it('disables the button while the request is open, then shows success in both places', async () => {
    let finish
    global.fetch = jest.fn(() => new Promise((resolve) => (finish = resolve)))
    const user = userEvent.setup()
    renderForms()

    await user.type(screen.getByLabelText('Your email address'), 'me@mail.com')
    await user.click(screen.getAllByRole('button', { name: 'Join the waitlist' })[0])

    const button = screen.getByRole('button', { name: 'Joining…' })
    expect(button).toBeDisabled()
    await user.click(button)
    expect(global.fetch).toHaveBeenCalledTimes(1)

    finish({ ok: true, status: 200 })

    await waitFor(() => expect(screen.getAllByText('You are on the waitlist.')).toHaveLength(2))
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
    expect(screen.getByText('We will send you an email when Voyaj is available.').parentElement.parentElement).toHaveFocus()
  })

  it('moves focus to the success message of the form that was used', async () => {
    const user = userEvent.setup()
    renderForms()

    await user.type(screen.getByLabelText('Email address'), 'me@mail.com')
    await user.click(screen.getAllByRole('button', { name: 'Join the waitlist' })[1])

    const success = await screen.findByText('We will send you an email at launch. Send this page to your friends.')
    expect(success.parentElement).toHaveFocus()
  })

  it('sends only the email from the hero form', async () => {
    const user = userEvent.setup()
    renderForms()

    await user.type(screen.getByLabelText('Your email address'), 'me@mail.com')
    await user.click(screen.getAllByRole('button', { name: 'Join the waitlist' })[0])

    await screen.findAllByText('You are on the waitlist.')
    expect(global.fetch).toHaveBeenCalledWith('http://api.test/api/v1/waitlist', expect.objectContaining({ method: 'POST' }))
    expect(sentBody()).toEqual({ email: 'me@mail.com' })
  })

  it('sends the email and the destination from the waitlist card', async () => {
    const user = userEvent.setup()
    renderForms()

    await user.type(screen.getByLabelText('Email address'), 'me@mail.com')
    await user.type(screen.getByLabelText(/Your first destination/), 'Goa')
    await user.click(screen.getAllByRole('button', { name: 'Join the waitlist' })[1])

    await screen.findAllByText('You are on the waitlist.')
    expect(sentBody()).toEqual({ email: 'me@mail.com', destination: 'Goa' })
  })
})

describe('failures', () => {
  it('shows the email message when the server refuses the email', async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: false, status: 400 }))
    const user = userEvent.setup()
    renderForms()
    const input = screen.getByLabelText('Your email address')

    await user.type(input, 'me@mail.com')
    await user.click(screen.getAllByRole('button', { name: 'Join the waitlist' })[0])

    expect(await screen.findByText(WAITLIST_MESSAGES.invalid)).toBeInTheDocument()
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getAllByRole('button', { name: 'Join the waitlist' })[0]).toBeEnabled()
  })

  it('shows a try-again message under the card button when the server fails', async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: false, status: 500 }))
    const user = userEvent.setup()
    renderForms()
    const input = screen.getByLabelText('Email address')

    await user.type(input, 'me@mail.com')
    await user.click(screen.getAllByRole('button', { name: 'Join the waitlist' })[1])

    expect(await screen.findByText(WAITLIST_MESSAGES.failed)).toBeInTheDocument()
    expect(input).not.toHaveAttribute('aria-invalid')
    expect(screen.queryByText('You are on the waitlist.')).not.toBeInTheDocument()
  })

  it('shows a try-again message when the network is down', async () => {
    global.fetch = jest.fn(() => Promise.reject(new TypeError('Failed to fetch')))
    const user = userEvent.setup()
    renderForms()

    await user.type(screen.getByLabelText('Your email address'), 'me@mail.com')
    await user.click(screen.getAllByRole('button', { name: 'Join the waitlist' })[0])

    expect(await screen.findByText(WAITLIST_MESSAGES.failed)).toBeInTheDocument()
  })
})

describe('useWaitlist', () => {
  it('needs a WaitlistProvider', () => {
    function Orphan() {
      useWaitlist()
      return null
    }
    const silenceReactError = jest.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<Orphan />)).toThrow('useWaitlist must be used inside <WaitlistProvider>')
    silenceReactError.mockRestore()
  })
})
