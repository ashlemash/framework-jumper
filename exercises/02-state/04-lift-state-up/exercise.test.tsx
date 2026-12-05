import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Converter, TemperatureInput } from './exercise'

describe('TemperatureInput (controlled)', () => {
  it('shows the value it is given', () => {
    render(<TemperatureInput label="Celsius" value="21" onChange={() => {}} />)
    expect(screen.getByLabelText('Celsius')).toHaveValue('21')
  })

  it('reports edits through onChange', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<TemperatureInput label="Celsius" value="2" onChange={onChange} />)
    await user.type(screen.getByLabelText('Celsius'), '5')
    expect(onChange).toHaveBeenCalledWith('25')
  })
})

describe('Converter', () => {
  it('converts Celsius to Fahrenheit', async () => {
    const user = userEvent.setup()
    render(<Converter />)
    await user.type(screen.getByLabelText('Celsius'), '100')
    expect(screen.getByLabelText('Fahrenheit')).toHaveValue('212')
  })

  it('converts Fahrenheit to Celsius', async () => {
    const user = userEvent.setup()
    render(<Converter />)
    await user.type(screen.getByLabelText('Fahrenheit'), '50')
    expect(screen.getByLabelText('Celsius')).toHaveValue('10')
  })

  it('keeps exactly what you typed in the field you are editing', async () => {
    const user = userEvent.setup()
    render(<Converter />)
    await user.type(screen.getByLabelText('Fahrenheit'), '1')
    expect(screen.getByLabelText('Fahrenheit')).toHaveValue('1')
    expect(screen.getByLabelText('Celsius')).toHaveValue('-17.22')
  })

  it('switches source of truth to whichever field was edited last', async () => {
    const user = userEvent.setup()
    render(<Converter />)
    await user.type(screen.getByLabelText('Celsius'), '20')
    await user.clear(screen.getByLabelText('Fahrenheit'))
    await user.type(screen.getByLabelText('Fahrenheit'), '-40')
    expect(screen.getByLabelText('Celsius')).toHaveValue('-40')
  })

  it('shows a verdict only when there is a temperature', async () => {
    const user = userEvent.setup()
    render(<Converter />)
    expect(screen.queryByText(/Boiling!|Freezing!/)).not.toBeInTheDocument()
    await user.type(screen.getByLabelText('Fahrenheit'), '212')
    expect(screen.getByText('Boiling!')).toBeInTheDocument()
    await user.clear(screen.getByLabelText('Fahrenheit'))
    await user.type(screen.getByLabelText('Celsius'), '-5')
    expect(screen.getByText('Freezing!')).toBeInTheDocument()
    await user.clear(screen.getByLabelText('Celsius'))
    await user.type(screen.getByLabelText('Celsius'), '50')
    expect(screen.queryByText(/Boiling!|Freezing!/)).not.toBeInTheDocument()
  })
})
