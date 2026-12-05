import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Rating, RatingField } from './exercise'

describe('Rating (controlled, stateless)', () => {
  it('renders five star buttons by default', () => {
    render(<Rating value={0} onChange={() => {}} />)
    expect(screen.getAllByRole('button')).toHaveLength(5)
    expect(screen.getByRole('button', { name: 'Rate 5' })).toBeInTheDocument()
  })

  it('respects max', () => {
    render(<Rating value={0} max={3} onChange={() => {}} />)
    expect(screen.getAllByRole('button')).toHaveLength(3)
  })

  it('fills stars up to value', () => {
    render(<Rating value={2} onChange={() => {}} />)
    expect(screen.getByRole('button', { name: 'Rate 2' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Rate 2' })).toHaveTextContent('★')
    expect(screen.getByRole('button', { name: 'Rate 3' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('button', { name: 'Rate 3' })).toHaveTextContent('☆')
  })

  it('reports clicks through onChange, without changing itself', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Rating value={1} onChange={onChange} />)
    await user.click(screen.getByRole('button', { name: 'Rate 4' }))
    expect(onChange).toHaveBeenCalledExactlyOnceWith(4)
    // Controlled: nothing changes until the parent passes a new value down.
    expect(screen.getByRole('button', { name: 'Rate 4' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('does not call onChange during render', () => {
    const onChange = vi.fn()
    render(<Rating value={0} onChange={onChange} />)
    expect(onChange).not.toHaveBeenCalled()
  })
})

describe('RatingField (owns the state)', () => {
  it('starts unrated and updates when a star is clicked', async () => {
    const user = userEvent.setup()
    render(<RatingField />)
    expect(screen.getByText('You rated 0/5')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Rate 3' }))
    expect(screen.getByText('You rated 3/5')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Rate 3' })).toHaveAttribute('aria-pressed', 'true')
  })
})
