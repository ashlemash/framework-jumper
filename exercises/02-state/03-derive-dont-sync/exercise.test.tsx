import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Profiler } from 'react'
import { describe, expect, it } from 'vitest'
import { ContactSearch, type Contact } from './exercise'

const people: Contact[] = [
  { id: 1, name: 'Ada Lovelace' },
  { id: 2, name: 'Grace Hopper' },
  { id: 3, name: 'Alan Turing' },
]

const names = () => screen.queryAllByRole('listitem').map((li) => li.textContent)

describe('ContactSearch', () => {
  it('filters case-insensitively as you type', async () => {
    const user = userEvent.setup()
    render(<ContactSearch contacts={people} />)
    await user.type(screen.getByLabelText('Search'), 'LA')
    expect(names()).toEqual(['Ada Lovelace', 'Alan Turing'])
    expect(screen.getByText('2 matches')).toBeInTheDocument()
  })

  it('updates when the parent passes new contacts', async () => {
    const user = userEvent.setup()
    const { rerender } = render(<ContactSearch contacts={people} />)
    await user.type(screen.getByLabelText('Search'), 'grace')
    expect(names()).toEqual(['Grace Hopper'])

    rerender(<ContactSearch contacts={[...people, { id: 4, name: 'Grace Kelly' }]} />)
    expect(names()).toEqual(['Grace Hopper', 'Grace Kelly'])
    expect(screen.getByText('2 matches')).toBeInTheDocument()
  })

  it('updates the count when contacts change with no query', () => {
    const { rerender } = render(<ContactSearch contacts={people} />)
    rerender(<ContactSearch contacts={people.slice(0, 1)} />)
    expect(screen.getByText('1 match')).toBeInTheDocument()
  })

  it('renders once per keystroke, not three times', async () => {
    const user = userEvent.setup()
    let renders = 0
    render(
      <Profiler id="search" onRender={() => renders++}>
        <ContactSearch contacts={people} />
      </Profiler>,
    )
    renders = 0
    await user.type(screen.getByLabelText('Search'), 'a')
    expect(renders).toBe(1)
  })
})
