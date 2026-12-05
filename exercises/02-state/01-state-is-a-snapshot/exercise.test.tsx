import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ScoreBoard } from './exercise'

describe('ScoreBoard', () => {
  it('+1 adds one', async () => {
    const user = userEvent.setup()
    render(<ScoreBoard />)
    await user.click(screen.getByRole('button', { name: '+1' }))
    expect(screen.getByText('Score: 1')).toBeInTheDocument()
  })

  it('+3 adds three', async () => {
    const user = userEvent.setup()
    render(<ScoreBoard />)
    await user.click(screen.getByRole('button', { name: '+3' }))
    expect(screen.getByText('Score: 3')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '+3' }))
    expect(screen.getByText('Score: 6')).toBeInTheDocument()
  })

  it('tells the parent the NEW score after +1', async () => {
    const user = userEvent.setup()
    const onScoreChange = vi.fn()
    render(<ScoreBoard onScoreChange={onScoreChange} />)
    await user.click(screen.getByRole('button', { name: '+1' }))
    await user.click(screen.getByRole('button', { name: '+1' }))
    expect(onScoreChange.mock.calls).toEqual([[1], [2]])
  })

  it('tells the parent the NEW score after +3', async () => {
    const user = userEvent.setup()
    const onScoreChange = vi.fn()
    render(<ScoreBoard onScoreChange={onScoreChange} />)
    await user.click(screen.getByRole('button', { name: '+1' }))
    await user.click(screen.getByRole('button', { name: '+3' }))
    expect(onScoreChange.mock.calls).toEqual([[1], [4]])
  })
})
