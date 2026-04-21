import { render, screen, fireEvent } from '@testing-library/react'
import { MantineProvider } from '@mantine/core'
import { vi } from 'vitest'
import Modal from './Modal'

test('renders modal with launch data', () => {
    const launch = {
        flight_number: 1,
        mission_name: 'Test',
        rocket: {
            rocket_name: 'Falcon 9',
        },
        links: {},
        details: 'details',
        }
    
    const mockDispatch = vi.fn()

    render(
        <MantineProvider>
            <Modal launch={launch} dispatch={mockDispatch} />
        </MantineProvider>
    )

    expect(screen.getByText('Mission name')).toBeInTheDocument()
    expect(screen.getByText('Falcon 9')).toBeInTheDocument()
    expect(screen.getByText('details')).toBeInTheDocument()
    
})

test('closes modal when close button is clicked', () => {
    const launch = {
        flight_number: 1,
        mission_name: 'Test',
        rocket: {
            rocket_name: 'Falcon 9',
        },
        links: {},
        details: 'details',
    }

    const mockDispatch = vi.fn()

    render(
        <MantineProvider>
            <Modal launch={launch} dispatch={mockDispatch} />
        </MantineProvider>
    )

    const closeBtn = screen.getByRole('button')
    fireEvent.click(closeBtn)

    expect(mockDispatch).toHaveBeenCalledWith({
        type: 'CLEAR_SELECTED_LAUNCH'
    })
})