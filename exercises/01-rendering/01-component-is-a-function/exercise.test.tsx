import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Greeting, UserCard } from './exercise'

describe('Greeting', () => {
  it('greets calmly by default', () => {
    render(<Greeting name="Ash" />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hello, Ash.')
  })

  it('greets excitedly when asked', () => {
    render(<Greeting name="Ash" excited />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hello, Ash!')
  })
})

describe('UserCard', () => {
  it('composes a Greeting inside a section', () => {
    const { container } = render(<UserCard name="Sam" role="Tech Lead" />)
    const section = container.querySelector('section')
    expect(section).not.toBeNull()
    expect(section).toContainElement(screen.getByRole('heading', { name: 'Hello, Sam.' }))
    expect(screen.getByText('Tech Lead')).toBeInTheDocument()
  })

  it('defaults the role to Developer', () => {
    render(<UserCard name="Sam" />)
    expect(screen.getByText('Developer')).toBeInTheDocument()
  })
})
