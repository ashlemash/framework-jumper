import { act, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { UserProfile, type User } from './exercise'

function controllableApi() {
  const pending = new Map<number, (u: User) => void>()
  const fetchUser = vi.fn(
    (id: number) => new Promise<User>((resolve) => pending.set(id, resolve)),
  )
  const respond = (user: User) => act(async () => pending.get(user.id)!(user))
  return { fetchUser, respond }
}

const ada = { id: 1, name: 'Ada Lovelace' }
const grace = { id: 2, name: 'Grace Hopper' }

describe('UserProfile', () => {
  it('shows Loading… then the user', async () => {
    const { fetchUser, respond } = controllableApi()
    render(<UserProfile userId={1} fetchUser={fetchUser} />)
    expect(screen.getByText('Loading…')).toBeInTheDocument()
    await respond(ada)
    expect(screen.getByRole('heading', { name: 'Ada Lovelace' })).toBeInTheDocument()
  })

  it('refetches when userId changes', async () => {
    const { fetchUser, respond } = controllableApi()
    const { rerender } = render(<UserProfile userId={1} fetchUser={fetchUser} />)
    await respond(ada)
    rerender(<UserProfile userId={2} fetchUser={fetchUser} />)
    expect(fetchUser).toHaveBeenLastCalledWith(2)
    await respond(grace)
    expect(screen.getByRole('heading', { name: 'Grace Hopper' })).toBeInTheDocument()
  })

  it('never shows the previous user while the next one loads', async () => {
    const { fetchUser, respond } = controllableApi()
    const { rerender } = render(<UserProfile userId={1} fetchUser={fetchUser} />)
    await respond(ada)
    rerender(<UserProfile userId={2} fetchUser={fetchUser} />)
    expect(screen.queryByText('Ada Lovelace')).not.toBeInTheDocument()
    expect(screen.getByText('Loading…')).toBeInTheDocument()
  })

  it('ignores a stale response that arrives late', async () => {
    const { fetchUser, respond } = controllableApi()
    const { rerender } = render(<UserProfile userId={1} fetchUser={fetchUser} />)
    rerender(<UserProfile userId={2} fetchUser={fetchUser} />)
    await respond(grace) // the fast, current one
    await respond(ada) // the slow, stale one
    expect(screen.getByRole('heading', { name: 'Grace Hopper' })).toBeInTheDocument()
    expect(screen.queryByText('Ada Lovelace')).not.toBeInTheDocument()
  })
})
