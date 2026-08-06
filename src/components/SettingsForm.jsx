import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  defaultSettings,
  settingsSchema,
  timezones,
} from '../schemas/settingsSchema'

function FieldError({ message }) {
  if (!message) return null
  return (
    <p className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">
      {message}
    </p>
  )
}

function FormField({ label, htmlFor, error, children, hint }) {
  return (
    <div className="space-y-1">
      <label
        htmlFor={htmlFor}
        className="block text-sm font-medium text-[var(--text-h)]"
      >
        {label}
      </label>
      {children}
      {hint && !error && (
        <p className="text-xs text-[var(--text)] opacity-80">{hint}</p>
      )}
      <FieldError message={error} />
    </div>
  )
}

export default function SettingsForm() {
  const [savedData, setSavedData] = useState(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(settingsSchema),
    defaultValues: defaultSettings,
    mode: 'onBlur',
  })

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 600))
    setSavedData(data)
  }

  const onReset = () => {
    reset(defaultSettings)
    setSavedData(null)
  }

  return (
    <div className="mx-auto w-full max-w-xl px-6 py-10 text-left">
      <header className="mb-8">
        <h1 className="mb-2 text-left text-3xl font-medium tracking-tight text-[var(--text-h)]">
          Settings
        </h1>
        <p className="text-sm text-[var(--text)]">
          Update your profile and preferences. All required fields are validated
          on blur and submit.
        </p>
      </header>

      {savedData && (
        <div
          className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200"
          role="status"
        >
          Settings saved successfully.
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-6 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-[var(--shadow)]"
      >
        <fieldset className="space-y-5">
          <legend className="mb-1 text-base font-medium text-[var(--text-h)]">
            Profile
          </legend>

          <FormField
            label="Display name"
            htmlFor="displayName"
            error={errors.displayName?.message}
          >
            <input
              id="displayName"
              type="text"
              autoComplete="name"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text-h)] outline-none transition focus:border-[var(--accent-border)] focus:ring-2 focus:ring-[var(--accent-bg)]"
              aria-invalid={errors.displayName ? 'true' : 'false'}
              {...register('displayName')}
            />
          </FormField>

          <FormField
            label="Email"
            htmlFor="email"
            error={errors.email?.message}
          >
            <input
              id="email"
              type="email"
              autoComplete="email"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text-h)] outline-none transition focus:border-[var(--accent-border)] focus:ring-2 focus:ring-[var(--accent-bg)]"
              aria-invalid={errors.email ? 'true' : 'false'}
              {...register('email')}
            />
          </FormField>

          <FormField
            label="Username"
            htmlFor="username"
            error={errors.username?.message}
            hint="Letters, numbers, and underscores only."
          >
            <input
              id="username"
              type="text"
              autoComplete="username"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text-h)] outline-none transition focus:border-[var(--accent-border)] focus:ring-2 focus:ring-[var(--accent-bg)]"
              aria-invalid={errors.username ? 'true' : 'false'}
              {...register('username')}
            />
          </FormField>

          <FormField
            label="Bio"
            htmlFor="bio"
            error={errors.bio?.message}
            hint="Optional. Up to 200 characters."
          >
            <textarea
              id="bio"
              rows={3}
              className="w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text-h)] outline-none transition focus:border-[var(--accent-border)] focus:ring-2 focus:ring-[var(--accent-bg)]"
              aria-invalid={errors.bio ? 'true' : 'false'}
              {...register('bio')}
            />
          </FormField>

          <FormField
            label="Website"
            htmlFor="website"
            error={errors.website?.message}
            hint="Optional. Include https://"
          >
            <input
              id="website"
              type="url"
              placeholder="https://example.com"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text-h)] outline-none transition focus:border-[var(--accent-border)] focus:ring-2 focus:ring-[var(--accent-bg)]"
              aria-invalid={errors.website ? 'true' : 'false'}
              {...register('website')}
            />
          </FormField>
        </fieldset>

        <fieldset className="space-y-5 border-t border-[var(--border)] pt-5">
          <legend className="mb-1 text-base font-medium text-[var(--text-h)]">
            Preferences
          </legend>

          <FormField
            label="Timezone"
            htmlFor="timezone"
            error={errors.timezone?.message}
          >
            <select
              id="timezone"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text-h)] outline-none transition focus:border-[var(--accent-border)] focus:ring-2 focus:ring-[var(--accent-bg)]"
              aria-invalid={errors.timezone ? 'true' : 'false'}
              {...register('timezone')}
            >
              {timezones.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Theme" htmlFor="theme-light" error={errors.theme?.message}>
            <div className="flex flex-wrap gap-4 pt-1">
              {[
                { value: 'light', label: 'Light' },
                { value: 'dark', label: 'Dark' },
                { value: 'system', label: 'System' },
              ].map(({ value, label }) => (
                <label
                  key={value}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm text-[var(--text-h)]"
                >
                  <input
                    id={`theme-${value}`}
                    type="radio"
                    value={value}
                    className="accent-[var(--accent)]"
                    {...register('theme')}
                  />
                  {label}
                </label>
              ))}
            </div>
          </FormField>

          <div className="flex items-start gap-3">
            <input
              id="emailNotifications"
              type="checkbox"
              className="mt-1 accent-[var(--accent)]"
              {...register('emailNotifications')}
            />
            <div>
              <label
                htmlFor="emailNotifications"
                className="block text-sm font-medium text-[var(--text-h)]"
              >
                Email notifications
              </label>
              <p className="text-xs text-[var(--text)] opacity-80">
                Receive updates about activity on your account.
              </p>
            </div>
          </div>
        </fieldset>

        <div className="flex flex-wrap gap-3 border-t border-[var(--border)] pt-5">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Saving…' : 'Save settings'}
          </button>
          <button
            type="button"
            onClick={onReset}
            disabled={isSubmitting || !isDirty}
            className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text-h)] transition hover:bg-[var(--code-bg)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  )
}
