import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ProfilePicker, type Profile } from './exercise'

const profiles: Profile[] = [
  { id: 1, name: 'Ada Lovelace' },
  { id: 2, name: 'Grace Hopper' },
]

const input = () => screen.getByLabelText('Name')
const pick = (name: string) => userEvent.click(screen.getByRole('button', { name }))

describe('ProfilePicker', () => {
  it('shows the selected profile in the editor', async () => {
    render(<ProfilePicker profiles={profiles} />)
    expect(input()).toHaveValue('Ada Lovelace')
    await pick('Grace Hopper')
    expect(input()).toHaveValue('Grace Hopper')
  })

  it('starts fresh when switching, discarding the other draft', async () => {
    const user = userEvent.setup()
    render(<ProfilePicker profiles={profiles} />)
    await user.type(input(), ' (edited)')
    expect(input()).toHaveValue('Ada Lovelace (edited)')
    await pick('Grace Hopper')
    expect(input()).toHaveValue('Grace Hopper')
    await pick('Ada Lovelace')
    expect(input()).toHaveValue('Ada Lovelace')
  })

  it('does not report a rename on mount', () => {
    const onRename = vi.fn()
    render(<ProfilePicker profiles={profiles} onRename={onRename} />)
    expect(onRename).not.toHaveBeenCalled()
  })

  it('does not report a rename just because you switched profiles', async () => {
    const onRename = vi.fn()
    render(<ProfilePicker profiles={profiles} onRename={onRename} />)
    await pick('Grace Hopper')
    expect(onRename).not.toHaveBeenCalled()
  })

  it('reports renames as the user types', async () => {
    const user = userEvent.setup()
    const onRename = vi.fn()
    render(<ProfilePicker profiles={profiles} onRename={onRename} />)
    await pick('Grace Hopper')
    await user.type(input(), '!')
    expect(onRename).toHaveBeenCalledExactlyOnceWith(2, 'Grace Hopper!')
  })
})
