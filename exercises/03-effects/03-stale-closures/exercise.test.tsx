import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ChatBox } from './exercise'

const typeMessage = (text: string) => fireEvent.change(screen.getByLabelText('Message'), { target: { value: text } })
const pressShortcut = () => fireEvent.keyDown(window, { key: 'Enter', ctrlKey: true })

describe('ChatBox', () => {
  afterEach(() => vi.useRealTimers())

  it('counts the seconds it has been open', () => {
    vi.useFakeTimers()
    render(<ChatBox onSend={() => {}} />)
    for (let i = 0; i < 3; i++) act(() => vi.advanceTimersByTime(1000))
    expect(screen.getByText('Open for 3s')).toBeInTheDocument()
  })

  it('sends with the button', () => {
    const onSend = vi.fn()
    render(<ChatBox onSend={onSend} />)
    typeMessage('hello')
    fireEvent.click(screen.getByRole('button', { name: 'Send' }))
    expect(onSend).toHaveBeenCalledExactlyOnceWith('hello')
  })

  it('sends the CURRENT message with Ctrl+Enter', () => {
    const onSend = vi.fn()
    render(<ChatBox onSend={onSend} />)
    typeMessage('hello there')
    pressShortcut()
    expect(onSend).toHaveBeenCalledExactlyOnceWith('hello there')
    expect(screen.getByLabelText('Message')).toHaveValue('')
  })

  it('uses the latest onSend prop for the shortcut', () => {
    const first = vi.fn()
    const second = vi.fn()
    const { rerender } = render(<ChatBox onSend={first} />)
    rerender(<ChatBox onSend={second} />)
    typeMessage('hi')
    pressShortcut()
    expect(first).not.toHaveBeenCalled()
    expect(second).toHaveBeenCalledWith('hi')
  })

  it('registers the keydown listener once, not on every keystroke', () => {
    const add = vi.spyOn(window, 'addEventListener')
    render(<ChatBox onSend={() => {}} />)
    typeMessage('a')
    typeMessage('ab')
    typeMessage('abc')
    const keydowns = add.mock.calls.filter(([type]) => type === 'keydown')
    expect(keydowns).toHaveLength(1)
  })
})
