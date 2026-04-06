import { SevimliContext } from '../hooks/useSevimli'
import useLocalStorage from '../hooks/useLocalStorage'


export function SevimliProvider({ children }) {
  const [sevimliler, setSevimliler] = useLocalStorage('sevimliler', [])

  function elave(film) {
    setSevimliler(prev => [...prev, film])
  }

  function sil(id) {
    setSevimliler(prev => prev.filter(f => f.imdbID !== id))
  }

  function varmi(id) {
    return sevimliler.some(f => f.imdbID === id)
  }

  return (
    <SevimliContext.Provider value={{ sevimliler, elave, sil, varmi }}>
      {children}
    </SevimliContext.Provider>
  )
}