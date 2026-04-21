import { useEffect, useRef, useReducer} from 'react'
import { initialState, reducer } from './reducer'
import './App.css'
import LaunchList from './components/LaunchList/LaunchList'
import Modal from './components/Modal/Modal'

function App() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const didFetch = useRef(false)

  useEffect(() => {
    if (didFetch.current) return
    didFetch.current = true

    const fetchFunc = async () => {
      dispatch( {type: 'FETCH_START' })

      try {
        const response = await fetch (
          'https://api.spacexdata.com/v3/launches?launch_year=2020'
        )
        const data = await response.json()
        dispatch( { type: 'FETCH_SUCCESS', payload: data })
      } catch {
        dispatch( { type: 'FETCH_ERROR', payload: 'Error' })
      }
    }
    fetchFunc()
  }, [])
  
  return (
    <>
    <LaunchList launches={state.launches} dispatch={dispatch} />

    {state.selectedLaunch && (
      <Modal launch={state.selectedLaunch} dispatch={dispatch} />
    )}
    </>
  )
}

export default App
