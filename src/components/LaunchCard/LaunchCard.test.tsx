import { render, screen, fireEvent } from '@testing-library/react'
import { MantineProvider } from '@mantine/core'
import { vi } from 'vitest'
import LaunchCard from './LaunchCard'


test('calls dispatch when "See more" is clicked' , () => {
    
    const launch = {
        flight_number: 1,
        mission_name: 'Test',
        rocket: {
            rocket_name: 'Falcon 9',
        },
        links: {},
        details: null,
        }
    

    const mockDispatch = vi.fn()   
    
    render(
        <MantineProvider>
            <LaunchCard launch={launch} dispatch={mockDispatch} />
        </MantineProvider>
    )

    const button = screen.getByText('See more')
    fireEvent.click(button)

    expect(mockDispatch).toHaveBeenCalledWith({
        type: 'SELECT_LAUNCH',
        payload: launch,
    })

})


