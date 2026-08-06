import { describe, expect, it } from 'vitest'
import { defaultSettings, settingsSchema } from './settingsSchema'

const validData = {
  ...defaultSettings,
  fullName: 'Jane Doe',
  email: 'jane@example.com',
  password: 'password123',
  confirmPassword: 'password123',
}

describe('settingsSchema', () => {
  it('accepts valid settings', () => {
    const result = settingsSchema.safeParse(validData)
    expect(result.success).toBe(true)
  })

  it('requires full name', () => {
    const result = settingsSchema.safeParse({ ...validData, fullName: '' })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Full name is required')
    }
  })

  it('requires a valid email', () => {
    const result = settingsSchema.safeParse({ ...validData, email: 'not-an-email' })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Enter a valid email address')
    }
  })

  it('requires password to be at least 8 characters', () => {
    const result = settingsSchema.safeParse({
      ...validData,
      password: 'short',
      confirmPassword: 'short',
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Password must be at least 8 characters',
      )
    }
  })

  it('requires passwords to match', () => {
    const result = settingsSchema.safeParse({
      ...validData,
      confirmPassword: 'different-password',
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Passwords must match')
      expect(result.error.issues[0].path).toEqual(['confirmPassword'])
    }
  })
})
