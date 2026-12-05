import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Counter } from './exercise'

describe('Counter', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
  })

  it('starts at zero', () => {
    render(<Counter />)
    expect(screen.getByText('Count: 0')).toBeInTheDocument()
  })

  it('increments when clicked', async () => {
    const user = userEvent.setup()
    render(<Counter />)
    await user.click(screen.getByRole('button', { name: 'Increment' }))
    await user.click(screen.getByRole('button', { name: 'Increment' }))
    expect(screen.getByText('Count: 2')).toBeInTheDocument()
  })

  it('shows the doubled value, kept in sync', async () => {
    const user = userEvent.setup()
    render(<Counter />)
    expect(screen.getByText('Double: 0')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Increment' }))
    await user.click(screen.getByRole('button', { name: 'Increment' }))
    await user.click(screen.getByRole('button', { name: 'Increment' }))
    expect(screen.getByText('Double: 6')).toBeInTheDocument()
  })

  it('resets to zero', async () => {
    const user = userEvent.setup()
    render(<Counter />)
    await user.click(screen.getByRole('button', { name: 'Increment' }))
    await user.click(screen.getByRole('button', { name: 'Reset' }))
    expect(screen.getByText('Count: 0')).toBeInTheDocument()
    expect(screen.getByText('Double: 0')).toBeInTheDocument()
  })

  it('keeps separate state per instance', async () => {
    const user = userEvent.setup()
    render(
      <>
        <Counter />
        <Counter />
      </>,
    )
    await user.click(screen.getAllByRole('button', { name: 'Increment' })[0])
    expect(screen.getByText('Count: 1')).toBeInTheDocument()
    expect(screen.getByText('Count: 0')).toBeInTheDocument()
  })
})
