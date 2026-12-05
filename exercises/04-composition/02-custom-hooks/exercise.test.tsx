import { act, render, renderHook, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Switch, ThemeToggle, useLocalStorage, useToggle } from './exercise'

beforeEach(() => localStorage.clear())

describe('useToggle', () => {
  it('starts with the initial value and flips', () => {
    const { result } = renderHook(() => useToggle(true))
    expect(result.current[0]).toBe(true)
    act(() => result.current[1]())
    expect(result.current[0]).toBe(false)
  })

  it('flips correctly when called twice in one batch', () => {
    const { result } = renderHook(() => useToggle())
    act(() => {
      result.current[1]()
      result.current[1]()
    })
    expect(result.current[0]).toBe(false)
  })

  it('gives every caller its own state (not a singleton!)', () => {
    const a = renderHook(() => useToggle())
    const b = renderHook(() => useToggle())
    act(() => a.result.current[1]())
    expect(a.result.current[0]).toBe(true)
    expect(b.result.current[0]).toBe(false)
  })
})

describe('useLocalStorage', () => {
  it('uses the initial value when nothing is stored', () => {
    const { result } = renderHook(() => useLocalStorage('count', 5))
    expect(result.current[0]).toBe(5)
  })

  it('reads an existing stored value', () => {
    localStorage.setItem('prefs', JSON.stringify({ compact: true }))
    const { result } = renderHook(() => useLocalStorage('prefs', { compact: false }))
    expect(result.current[0]).toEqual({ compact: true })
  })

  it('falls back to the initial value on garbage', () => {
    localStorage.setItem('count', '{not json')
    const { result } = renderHook(() => useLocalStorage('count', 1))
    expect(result.current[0]).toBe(1)
  })

  it('persists new values as JSON', () => {
    const { result } = renderHook(() => useLocalStorage('count', 0))
    act(() => result.current[1](42))
    expect(result.current[0]).toBe(42)
    expect(localStorage.getItem('count')).toBe('42')
  })

  it('supports updater functions, like a real setter', () => {
    const { result } = renderHook(() => useLocalStorage('count', 0))
    act(() => {
      result.current[1]((n) => n + 1)
      result.current[1]((n) => n + 1)
    })
    expect(result.current[0]).toBe(2)
    expect(localStorage.getItem('count')).toBe('2')
  })

  it('reads storage only once (lazy initial state)', () => {
    const getItem = vi.spyOn(Storage.prototype, 'getItem')
    const { result, rerender } = renderHook(() => useLocalStorage('count', 0))
    act(() => result.current[1](1))
    rerender()
    rerender()
    expect(getItem).toHaveBeenCalledTimes(1)
  })
})

describe('components', () => {
  it('Switches are independent', async () => {
    const user = userEvent.setup()
    render(
      <>
        <Switch label="Wi-Fi" />
        <Switch label="Bluetooth" />
      </>,
    )
    await user.click(screen.getByRole('switch', { name: 'Wi-Fi' }))
    expect(screen.getByRole('switch', { name: 'Wi-Fi' })).toBeChecked()
    expect(screen.getByRole('switch', { name: 'Bluetooth' })).not.toBeChecked()
  })

  it('ThemeToggle remembers across remounts', async () => {
    const user = userEvent.setup()
    const first = render(<ThemeToggle />)
    await user.click(screen.getByRole('button', { name: 'Theme: light' }))
    first.unmount()
    render(<ThemeToggle />)
    expect(screen.getByRole('button', { name: 'Theme: dark' })).toBeInTheDocument()
  })
})
