import { z } from 'zod'

export const settingsSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, 'Display name must be at least 2 characters')
    .max(50, 'Display name must be 50 characters or less'),
  email: z.string().trim().email('Enter a valid email address'),
  username: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be 20 characters or less')
    .regex(
      /^[a-zA-Z0-9_]+$/,
      'Username can only contain letters, numbers, and underscores',
    ),
  bio: z
    .string()
    .max(200, 'Bio must be 200 characters or less')
    .optional()
    .or(z.literal('')),
  website: z.union([
    z.literal(''),
    z.string().trim().url('Enter a valid URL (include https://)'),
  ]),
  timezone: z.string().min(1, 'Select a timezone'),
  emailNotifications: z.boolean(),
  theme: z.enum(['light', 'dark', 'system'], {
    error: 'Select a theme',
  }),
})

export const defaultSettings = {
  displayName: '',
  email: '',
  username: '',
  bio: '',
  website: '',
  timezone: 'UTC',
  emailNotifications: true,
  theme: 'system',
}

export const timezones = [
  'UTC',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Asia/Tokyo',
  'Asia/Kolkata',
  'Australia/Sydney',
]
