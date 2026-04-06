import { useState } from 'react'
import useFetch from '../hooks/useFetch'
import FilmKarti from '../components/FilmKarti'
import Axtaris from '../components/Axtaris'
import Yuklenir from '../components/Yuklenir'
import Xeta from '../components/Xeta'

const RANDOM_SÖZLƏR = ['love', 'war', 'dark', 'fire', 'hero', 'lost', 'rise']

function Ana() {


  const [axtar, setAxtar] = useState('')
  const [url, setUrl] = useState(() => {
    const randomSöz = RANDOM_SÖZLƏR[Math.floor(Math.random() * RANDOM_SÖZLƏR.length)]
    return `https://www.omdbapi.com/?s=${randomSöz}&apikey=${import.meta.env.VITE_OMDB_KEY}`
  }
  )

  const [data, xeta, yuklenir] = useFetch(url)

  function axtaris(e) {
    e.preventDefault()
    setUrl(`https://www.omdbapi.com/?s=${axtar}&apikey=${import.meta.env.VITE_OMDB_KEY}`)
  }


  if (yuklenir) return <Yuklenir />
  if (xeta) return <Xeta mesaj={xeta} />

  return (
    <div className="min-h-screen text-gray-900">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-4xl font-bold text-center mb-2 text-white">
          Film Axtarışı
        </h1>
        <p className="text-center text-white/70 mb-8">
          İstədiyiniz filmi axtarın
        </p>

        <Axtaris axtar={axtar} setAxtar={setAxtar} onSubmit={axtaris} />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {data?.Search?.map(film => (
            <FilmKarti key={film.imdbID} film={film} />
          ))}
        </div>

      </div>
    </div>
  )
}

export default Ana