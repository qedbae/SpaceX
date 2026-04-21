import type { Launch, Action } from "../../types";
import { Card, Text, Image, Button } from '@mantine/core'
import { createPortal } from "react-dom";
import { IconX } from '@tabler/icons-react'



type ModalProps = {
    launch: Launch,
    dispatch: React.Dispatch<Action>,
}

const Modal = ({ launch, dispatch }: ModalProps) => {

    const info = [
        {label: 'Mission name', value: launch.mission_name},
        {label: 'Rocket name', value: launch.rocket.rocket_name},
        {label: 'Details', value: launch.details || 'No details'}
    ]

    return createPortal(
       <div className="overlay" 
       onClick={() => dispatch({ type: 'CLEAR_SELECTED_LAUNCH' })}>
        <Card className='modal' shadow="sm" padding="md" radius="md" withBorder
        onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
                <Text fw={600} size='xl'>{launch.mission_name}</Text>
                <Button variant="subtle" c="grey" 
                onClick={() => dispatch({ type:'CLEAR_SELECTED_LAUNCH' })}>
                    <IconX size={30}/>
                </Button>
            </div>
            <Image w={300} mx="auto" mb='lg' src={launch.links?.mission_patch || './placeholder.png'}/>
            <div className="modal-info">
                {info.map(({ label, value}) => (
                    <div className="modal-text" key={label}>
                        <Text fw={500}>{label}</Text>
                        <Text c="dimmed">{value}</Text>
                    </div>
                ))}
            </div> 
        </Card>
        </div>,
        document.body
    )
}

export default Modal