import { useContext , createContext} from 'react'

export const SevimliContext = createContext()

export function useSevimli() {
  return useContext(SevimliContext)
}