import { render, screen } from '@testing-library/react'
import PrivacyPage, { metadata as privacyMetadata } from '@/app/privacy/page'
import TermsPage, { metadata as termsMetadata } from '@/app/terms/page'

describe.each([
  ['Privacy policy', PrivacyPage, privacyMetadata, '/terms', 'terms of use'],
  ['Terms of use', TermsPage, termsMetadata, '/privacy', 'privacy policy'],
])('%s page', (title, Page, metadata, otherHref, otherName) => {
  it('has its own title and a single h1', () => {
    render(<Page />)
    expect(metadata.title).toBe(`${title} — Voyaj`)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(title)
    expect(screen.getByText('Last updated: 13 December 2026')).toBeInTheDocument()
  })

  it('gives the contact email and links to the other legal page', () => {
    render(<Page />)
    for (const link of screen.getAllByRole('link', { name: 'support@voyaj.xyz' })) {
      expect(link).toHaveAttribute('href', 'mailto:support@voyaj.xyz')
    }
    expect(screen.getByRole('link', { name: otherName })).toHaveAttribute('href', otherHref)
  })

  it('has no placeholders left', () => {
    const { container } = render(<Page />)
    expect(container.textContent).not.toMatch(/\[[A-Z @]+\]/)
  })
})

describe('Privacy policy', () => {
  it('names what the waitlist stores and who processes it', () => {
    render(<PrivacyPage />)
    expect(screen.getByText('Your email address.')).toBeInTheDocument()
    expect(screen.getByText('Your first destination, if you type one. This is optional.')).toBeInTheDocument()
    for (const provider of ['Vercel', 'MongoDB Atlas', 'Resend', 'Our email service']) {
      expect(screen.getByText(provider)).toBeInTheDocument()
    }
  })
})
