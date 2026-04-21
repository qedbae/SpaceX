import type { State, Action } from './types'

export const initialState: State = {
    launches: [],
    error: null,
    selectedLaunch: null,
    loading: false,
}

export const reducer = (state: State, action: Action): State => {
    switch(action.type) {
        case 'FETCH_START':
            return {...state, 
                loading: true,
                error: null
            }
        case 'FETCH_SUCCESS':
            return {...state,
                loading: false,
                error: null,
                launches: action.payload,
            }
        case 'FETCH_ERROR':
            return {...state,
                loading: false,
                error: action.payload,
            }
        case 'SELECT_LAUNCH':
            return {...state,
                selectedLaunch: action.payload
            }
        case 'CLEAR_SELECTED_LAUNCH':
            return {...state,
                selectedLaunch: null
            }
        default:
            return state
        }     
}