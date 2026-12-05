import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ShoppingList, type Item } from './exercise'

const makeItems = (): Item[] => [
  { id: 1, name: 'Milk', bought: false },
  { id: 2, name: 'Bread', bought: false },
]

describe('ShoppingList', () => {
  it('adds an item and clears the input', async () => {
    const user = userEvent.setup()
    render(<ShoppingList initialItems={makeItems()} />)
    await user.type(screen.getByLabelText('New item'), 'Eggs{Enter}')
    expect(screen.getByLabelText('Eggs')).toBeInTheDocument()
    expect(screen.getByLabelText('New item')).toHaveValue('')
    expect(screen.getByText('3 left to buy')).toBeInTheDocument()
  })

  it('does not mutate the initialItems prop when adding', async () => {
    const user = userEvent.setup()
    const initial = makeItems()
    render(<ShoppingList initialItems={initial} />)
    await user.type(screen.getByLabelText('New item'), 'Eggs{Enter}')
    expect(initial).toEqual(makeItems())
  })

  it('toggles an item as bought', async () => {
    const user = userEvent.setup()
    render(<ShoppingList initialItems={makeItems()} />)
    await user.click(screen.getByLabelText('Milk'))
    expect(screen.getByLabelText('Milk')).toBeChecked()
    expect(screen.getByText('1 left to buy')).toBeInTheDocument()
    await user.click(screen.getByLabelText('Milk'))
    expect(screen.getByLabelText('Milk')).not.toBeChecked()
    expect(screen.getByText('2 left to buy')).toBeInTheDocument()
  })

  it('does not mutate the original item objects when toggling', async () => {
    const user = userEvent.setup()
    const initial = makeItems()
    render(<ShoppingList initialItems={initial} />)
    await user.click(screen.getByLabelText('Bread'))
    expect(initial).toEqual(makeItems())
  })

  it('removes an item', async () => {
    const user = userEvent.setup()
    const initial = makeItems()
    render(<ShoppingList initialItems={initial} />)
    await user.click(screen.getByRole('button', { name: 'Remove Milk' }))
    expect(screen.queryByLabelText('Milk')).not.toBeInTheDocument()
    expect(screen.getByText('1 left to buy')).toBeInTheDocument()
    expect(initial).toEqual(makeItems())
  })
})
