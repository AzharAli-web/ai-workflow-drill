import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  defaultSettings,
  settingsSchema,
  themeOptions,
} from '../schemas/settingsSchema'

const inputClassName =
  'w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text-h)] outline-none transition focus:border-[var(--accent-border)] focus:ring-2 focus:ring-[var(--accent-bg)]'

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p
      id={id}
      className="mt-1 text-sm text-red-600 dark:text-red-400"
      role="alert"
    >
      {message}
    </p>
  )
}

function FormField({ label, htmlFor, error, children }) {
  const errorId = `${htmlFor}-error`

  return (
    <div className="space-y-1">
      <label
        htmlFor={htmlFor}
        className="block text-sm font-medium text-[var(--text-h)]"
      >
        {label}
      </label>
      {children}
      <FieldError id={errorId} message={error} />
    </div>
  )
}

export default function SettingsForm({
  defaultValues = defaultSettings,
  onSubmit,
  title = 'Settings',
  description = 'Update your profile and preferences.',
  successMessage = 'Settings saved successfully.',
  className = '',
}) {
  const [savedData, setSavedData] = useState(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(settingsSchema),
    defaultValues,
    mode: 'onBlur',
  })

  const onFormSubmit = async (data) => {
    const payload = { ...data }
    delete payload.confirmPassword

    if (onSubmit) {
      await onSubmit(payload)
    } else {
      await new Promise((resolve) => setTimeout(resolve, 600))
    }

    setSavedData(payload)
  }

  const onReset = () => {
    reset(defaultValues)
    setSavedData(null)
  }

  const fieldErrorProps = (fieldName) => {
    const error = errors[fieldName]
    const htmlFor = fieldName

    return {
      htmlFor,
      error: error?.message,
      errorId: `${htmlFor}-error`,
      invalid: Boolean(error),
    }
  }

  const fullNameField = fieldErrorProps('fullName')
  const emailField = fieldErrorProps('email')
  const passwordField = fieldErrorProps('password')
  const confirmPasswordField = fieldErrorProps('confirmPassword')
  const themeField = fieldErrorProps('theme')

  return (
    <div className={`mx-auto w-full max-w-xl px-6 py-10 text-left ${className}`}>
      <header className="mb-8">
        <h1 className="mb-2 text-left text-3xl font-medium tracking-tight text-[var(--text-h)]">
          {title}
        </h1>
        <p className="text-sm text-[var(--text)]">{description}</p>
      </header>

      {savedData && (
        <div
          className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200"
          role="status"
          aria-live="polite"
        >
          {successMessage}
        </div>
      )}

      <form
        onSubmit={handleSubmit(onFormSubmit)}
        noValidate
        className="space-y-6 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-[var(--shadow)]"
      >
        <fieldset className="space-y-5">
          <legend className="mb-1 text-base font-medium text-[var(--text-h)]">
            Profile
          </legend>

          <FormField
            label="Full Name"
            htmlFor={fullNameField.htmlFor}
            error={fullNameField.error}
          >
            <input
              id={fullNameField.htmlFor}
              type="text"
              autoComplete="name"
              className={inputClassName}
              aria-invalid={fullNameField.invalid}
              aria-describedby={
                fullNameField.error ? fullNameField.errorId : undefined
              }
              {...register('fullName')}
            />
          </FormField>

          <FormField
            label="Email"
            htmlFor={emailField.htmlFor}
            error={emailField.error}
          >
            <input
              id={emailField.htmlFor}
              type="email"
              autoComplete="email"
              className={inputClassName}
              aria-invalid={emailField.invalid}
              aria-describedby={
                emailField.error ? emailField.errorId : undefined
              }
              {...register('email')}
            />
          </FormField>

          <FormField
            label="Password"
            htmlFor={passwordField.htmlFor}
            error={passwordField.error}
          >
            <input
              id={passwordField.htmlFor}
              type="password"
              autoComplete="new-password"
              className={inputClassName}
              aria-invalid={passwordField.invalid}
              aria-describedby={
                passwordField.error ? passwordField.errorId : undefined
              }
              {...register('password')}
            />
          </FormField>

          <FormField
            label="Confirm Password"
            htmlFor={confirmPasswordField.htmlFor}
            error={confirmPasswordField.error}
          >
            <input
              id={confirmPasswordField.htmlFor}
              type="password"
              autoComplete="new-password"
              className={inputClassName}
              aria-invalid={confirmPasswordField.invalid}
              aria-describedby={
                confirmPasswordField.error
                  ? confirmPasswordField.errorId
                  : undefined
              }
              {...register('confirmPassword')}
            />
          </FormField>
        </fieldset>

        <fieldset className="space-y-5 border-t border-[var(--border)] pt-5">
          <legend className="mb-1 text-base font-medium text-[var(--text-h)]">
            Preferences
          </legend>

          <FormField
            label="Theme"
            htmlFor={themeField.htmlFor}
            error={themeField.error}
          >
            <select
              id={themeField.htmlFor}
              className={inputClassName}
              aria-invalid={themeField.invalid}
              aria-describedby={
                themeField.error ? themeField.errorId : undefined
              }
              {...register('theme')}
            >
              {themeOptions.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </FormField>

          <div className="flex items-start gap-3">
            <input
              id="enableNotifications"
              type="checkbox"
              className="mt-1 accent-[var(--accent)]"
              aria-describedby="enableNotifications-description"
              {...register('enableNotifications')}
            />
            <div>
              <label
                htmlFor="enableNotifications"
                className="block text-sm font-medium text-[var(--text-h)]"
              >
                Enable Notifications
              </label>
              <p
                id="enableNotifications-description"
                className="text-xs text-[var(--text)] opacity-80"
              >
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
