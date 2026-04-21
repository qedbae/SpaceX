
export type Launch = {
    flight_number: number
    mission_name: string
    links: {
        mission_patch_small?: string | null
        mission_patch?: string | null
    }
    rocket: {
        rocket_name: string
    }
    details? : string | null
}

export type State = {
    launches: Launch[]
    error: string | null
    selectedLaunch: Launch | null
    loading: boolean
}

export type Action = 
    | { type: 'FETCH_START'}
    | { type: 'FETCH_SUCCESS', payload: Launch[] }
    | { type: 'FETCH_ERROR', payload: string }
    | { type: 'SELECT_LAUNCH', payload: Launch }
    | { type: 'CLEAR_SELECTED_LAUNCH'}

