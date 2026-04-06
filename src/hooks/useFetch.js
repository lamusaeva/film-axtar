import { useState, useEffect } from 'react'

function useFetch(url) {
  const [data, setData] = useState([])
  const [yuklenir, setYuklenir] = useState(true)
  const [xeta, setXeta] = useState(null)
  
useEffect(() => {
  setData([])        
  setYuklenir(true)  
  setXeta(null)

  async function getData() {
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error('Xəta')
      const json = await res.json()
      setData(json)
    } catch (err) {
      setXeta(err.message)
    } finally {
      setYuklenir(false)
    }
  }

  getData()
}, [url])

  return [data, xeta, yuklenir]
}

export default useFetch