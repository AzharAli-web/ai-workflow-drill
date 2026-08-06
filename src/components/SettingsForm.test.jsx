import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import SettingsForm from './SettingsForm'

describe('SettingsForm', () => {
  it('renders all required fields with labels', () => {
    render(<SettingsForm />)

    expect(screen.getByLabelText(/^Full Name$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^Email$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^Password$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^Confirm Password$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^Theme$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^Enable Notifications$/i)).toBeInTheDocument()
  })

  it('shows validation errors when submitting an empty form', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(await screen.findByText('Full name is required')).toBeInTheDocument()
    expect(screen.getByText('Enter a valid email address')).toBeInTheDocument()
    expect(
      screen.getByText('Password must be at least 8 characters'),
    ).toBeInTheDocument()
  })

  it('shows a success message after a valid submit', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(undefined)

    render(<SettingsForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText(/^Full Name$/i), 'Jane Doe')
    await user.type(screen.getByLabelText(/^Email$/i), 'jane@example.com')
    await user.type(screen.getByLabelText(/^Password$/i), 'password123')
    await user.type(
      screen.getByLabelText(/^Confirm Password$/i),
      'password123',
    )
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        fullName: 'Jane Doe',
        email: 'jane@example.com',
        password: 'password123',
        theme: 'system',
        enableNotifications: true,
      })
    })

    expect(
      screen.getByText('Settings saved successfully.'),
    ).toBeInTheDocument()
  })

  it('marks invalid fields with aria-invalid', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    const fullNameInput = screen.getByLabelText(/^Full Name$/i)
    await user.click(fullNameInput)
    await user.tab()

    await waitFor(() => {
      expect(fullNameInput).toHaveAttribute('aria-invalid', 'true')
    })
  })
})
