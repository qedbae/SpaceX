import { render, screen } from '@testing-library/react'
import { MantineProvider } from '@mantine/core'
import LaunchList from './LaunchList'

test('renders launches', () => {
    const launches = [
        {
        flight_number: 1,
        mission_name: 'Test',
        rocket: {
            rocket_name:  'Falcon 9',
        },
        links: {},
        details: null,
        },
    ]
  render (
    <MantineProvider>
        <LaunchList launches={launches} dispatch={() => {}} />
    </MantineProvider>
)   
  expect(screen.getByText('Test')).toBeInTheDocument()
})