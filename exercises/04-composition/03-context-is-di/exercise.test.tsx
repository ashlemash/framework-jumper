import { render, renderHook, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { AddToCartButton, CartCount, CartProvider, CartSummary, useCart } from './exercise'

const coffee = { id: 'c', name: 'Coffee' }
const tea = { id: 't', name: 'Tea' }

describe('CartProvider + useCart', () => {
  it('shares state between sibling consumers', async () => {
    const user = userEvent.setup()
    render(
      <CartProvider>
        <AddToCartButton product={coffee} />
        <CartCount />
      </CartProvider>,
    )
    expect(screen.getByText('Cart: 0')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Add Coffee' }))
    await user.click(screen.getByRole('button', { name: 'Add Coffee' }))
    expect(screen.getByText('Cart: 2')).toBeInTheDocument()
  })

  it('merges repeat products into a quantity', async () => {
    const user = userEvent.setup()
    render(
      <CartProvider>
        <AddToCartButton product={coffee} />
        <AddToCartButton product={tea} />
        <CartSummary />
      </CartProvider>,
    )
    await user.click(screen.getByRole('button', { name: 'Add Coffee' }))
    await user.click(screen.getByRole('button', { name: 'Add Tea' }))
    await user.click(screen.getByRole('button', { name: 'Add Coffee' }))
    const rows = within(screen.getByRole('list', { name: 'Cart' })).getAllByRole('listitem')
    expect(rows.map((r) => r.textContent)).toEqual(['Coffee × 2', 'Tea × 1'])
  })

  it('scopes state to each provider, like component-level providers', async () => {
    const user = userEvent.setup()
    render(
      <>
        <section aria-label="left">
          <CartProvider>
            <AddToCartButton product={coffee} />
            <CartCount />
          </CartProvider>
        </section>
        <section aria-label="right">
          <CartProvider>
            <CartCount />
          </CartProvider>
        </section>
      </>,
    )
    await user.click(screen.getByRole('button', { name: 'Add Coffee' }))
    expect(within(screen.getByRole('region', { name: 'left' })).getByText('Cart: 1')).toBeInTheDocument()
    expect(within(screen.getByRole('region', { name: 'right' })).getByText('Cart: 0')).toBeInTheDocument()
  })

  it('throws a helpful error outside a provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => renderHook(() => useCart())).toThrow('useCart must be used inside <CartProvider>')
  })
})
