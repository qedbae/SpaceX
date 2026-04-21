import type { Action, Launch } from "../../types"
import { Card, Text, Image, Button } from '@mantine/core'


type LaunchCardProps = {
    launch: Launch,
    dispatch: React.Dispatch<Action>,
}

const LaunchCard = ({ launch, dispatch }: LaunchCardProps) => {
    return (
        <Card className='launch-card'
        shadow="sm" padding="md" radius="md" withBorder>
        <div className='card-content'>
            <Image src={launch.links?.mission_patch_small || './placeholder.png'} />
            <Text className="card-title" fw={600}>{launch.mission_name}</Text>
            <Text fw={400} c='dimmed'>{launch.rocket.rocket_name}</Text>
        </div>
        <Button
            onClick={() => 
                dispatch({ type: 'SELECT_LAUNCH', payload: launch })
            }
        >
        See more
        </Button>
        </Card>
    )
}

export default LaunchCard