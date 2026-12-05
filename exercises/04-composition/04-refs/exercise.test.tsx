import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, Profiler } from 'react'
import { describe, expect, it } from 'vitest'
import { ClickTracker, FancyInput, SearchBar } from './exercise'

describe('SearchBar', () => {
  it('focuses its own input, even with several on the page', async () => {
    const user = userEvent.setup()
    render(
      <>
        <SearchBar label="Users" />
        <SearchBar label="Projects" />
      </>,
    )
    await user.click(screen.getByRole('button', { name: 'Focus Projects' }))
    expect(screen.getByLabelText('Projects')).toHaveFocus()
    await user.click(screen.getByRole('button', { name: 'Focus Users' }))
    expect(screen.getByLabelText('Users')).toHaveFocus()
  })
})

describe('FancyInput', () => {
  it('exposes its inner <input> through the ref prop', () => {
    const ref = createRef<HTMLInputElement>()
    render(<FancyInput label="Email" ref={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLInputElement)
    expect(ref.current).toBe(screen.getByLabelText(/Email/))
  })
})

describe('ClickTracker', () => {
  it('counts clicks and reveals the count on Show', async () => {
    const user = userEvent.setup()
    render(<ClickTracker />)
    await user.click(screen.getByRole('button', { name: 'Click me' }))
    await user.click(screen.getByRole('button', { name: 'Click me' }))
    await user.click(screen.getByRole('button', { name: 'Click me' }))
    await user.click(screen.getByRole('button', { name: 'Show' }))
    expect(screen.getByText('Clicks: 3')).toBeInTheDocument()
  })

  it('does not re-render on clicks the UI does not show', async () => {
    const user = userEvent.setup()
    let renders = 0
    render(
      <Profiler id="tracker" onRender={() => renders++}>
        <ClickTracker />
      </Profiler>,
    )
    renders = 0
    await user.click(screen.getByRole('button', { name: 'Click me' }))
    await user.click(screen.getByRole('button', { name: 'Click me' }))
    expect(renders).toBe(0)
    await user.click(screen.getByRole('button', { name: 'Show' }))
    expect(renders).toBe(1)
  })
})
