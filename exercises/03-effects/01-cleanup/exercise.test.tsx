import { act, render, screen } from '@testing-library/react'
import { StrictMode } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Ticker } from './exercise'

const tick = (ms: number) => act(() => vi.advanceTimersByTime(ms))

describe('Ticker', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('ticks once per interval', () => {
    render(<Ticker />)
    tick(1000)
    tick(1000)
    tick(1000)
    expect(screen.getByText('Ticks: 3')).toBeInTheDocument()
  })

  it('keeps exactly one timer running', () => {
    render(<Ticker />)
    tick(1000)
    tick(1000)
    expect(vi.getTimerCount()).toBe(1)
  })

  it('clears its timer on unmount', () => {
    const { unmount } = render(<Ticker />)
    tick(1000)
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('swaps the timer when intervalMs changes', () => {
    const { rerender } = render(<Ticker intervalMs={1000} />)
    tick(1000)
    rerender(<Ticker intervalMs={250} />)
    tick(1000)
    expect(screen.getByText('Ticks: 5')).toBeInTheDocument()
    expect(vi.getTimerCount()).toBe(1)
  })

  it('survives StrictMode (setup → cleanup → setup)', () => {
    render(
      <StrictMode>
        <Ticker />
      </StrictMode>,
    )
    tick(1000)
    expect(screen.getByText('Ticks: 1')).toBeInTheDocument()
    expect(vi.getTimerCount()).toBe(1)
  })
})
