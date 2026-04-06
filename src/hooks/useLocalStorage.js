import { useState, useEffect } from 'react'

function useLocalStorage(key, ilkinDeyer) {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : ilkinDeyer
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(data))
  }, [data])

  return [data, setData]
}

export default useLocalStorage