import { joinWaitlist, validateEmail, waitlistUrl, WaitlistError } from '@/lib/waitlist'

describe('validateEmail', () => {
  it.each([
    ['', 'empty'],
    ['   ', 'empty'],
    [undefined, 'empty'],
    ['traveller', 'invalid'],
    ['traveller@', 'invalid'],
    ['traveller@mail', 'invalid'],
    ['two words@mail.com', 'invalid'],
    [`${'a'.repeat(250)}@mail.com`, 'invalid'],
    ['traveller@mail.com', null],
    ['  traveller@mail.com  ', null],
    ['me@agency.travel', null],
  ])('%j → %s', (value, expected) => {
    expect(validateEmail(value)).toBe(expected)
  })
})

describe('waitlistUrl', () => {
  const original = process.env.NEXT_PUBLIC_API_URL
  afterEach(() => {
    process.env.NEXT_PUBLIC_API_URL = original
  })

  it('points at the backend waitlist route', () => {
    process.env.NEXT_PUBLIC_API_URL = 'https://api.example.com/'
    expect(waitlistUrl()).toBe('https://api.example.com/api/v1/waitlist')
  })
})

describe('joinWaitlist', () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_API_URL = 'http://api.test'
    global.fetch = jest.fn()
  })

  const sentBody = () => JSON.parse(global.fetch.mock.calls[0][1].body)

  it('posts the trimmed email and destination as JSON', async () => {
    global.fetch.mockResolvedValue({ ok: true, status: 200 })
    await joinWaitlist({ email: ' me@mail.com ', destination: ' Kyoto ' })

    expect(global.fetch).toHaveBeenCalledWith(
      'http://api.test/api/v1/waitlist',
      expect.objectContaining({ method: 'POST', headers: { 'Content-Type': 'application/json' } })
    )
    expect(sentBody()).toEqual({ email: 'me@mail.com', destination: 'Kyoto' })
  })

  it('leaves out an empty destination', async () => {
    global.fetch.mockResolvedValue({ ok: true, status: 200 })
    await joinWaitlist({ email: 'me@mail.com', destination: '  ' })
    expect(sentBody()).toEqual({ email: 'me@mail.com' })
  })

  it.each([
    [{ ok: false, status: 400 }, 'invalid'],
    [{ ok: false, status: 500 }, 'failed'],
  ])('turns %j into a %s error', async (response, reason) => {
    global.fetch.mockResolvedValue(response)
    await expect(joinWaitlist({ email: 'me@mail.com' })).rejects.toMatchObject({
      name: 'WaitlistError',
      reason,
    })
  })

  it('turns a network error into a failed error', async () => {
    global.fetch.mockRejectedValue(new TypeError('Failed to fetch'))
    const error = await joinWaitlist({ email: 'me@mail.com' }).catch((e) => e)
    expect(error).toBeInstanceOf(WaitlistError)
    expect(error.reason).toBe('failed')
  })
})
