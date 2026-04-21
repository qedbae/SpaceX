import LaunchCard from "../LaunchCard/LaunchCard"
import type { Launch, Action } from "../../types"
import { Text } from '@mantine/core'

type LaunchListProps = {
    launches: Launch[],
    dispatch: React.Dispatch<Action>,
}

const LaunchList = ({ launches, dispatch}:LaunchListProps ) => {
    return(
        <>
        <Text ta="center" size="xl" fw={700} mt={20} mb={20}>SpaceX Launches 2020</Text>
        <div className="launch-list">
        {launches.map((launch) => (
            <LaunchCard 
                key={launch.flight_number + launch.mission_name}
                launch={launch}
                dispatch={dispatch}
        />
        ))}
        </div>
        </>
    )
}

export default LaunchList