import { useSevimli } from '../hooks/useSevimli'
import { Link } from 'react-router-dom'

function Sevimliler() {
  const { sevimliler, sil } = useSevimli()

  if (sevimliler.length === 0) return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white">
      <p className="text-6xl mb-4">🎬</p>
      <h2 className="text-2xl font-bold mb-2">Hələ sevimli yoxdur</h2>
      <p className="text-white/60 mb-6">Filmlərə baxıb sevimlilərə əlavə edin</p>
      <Link
        to="/"
        className="px-6 py-3 bg-pink-500 text-white font-bold rounded-xl hover:bg-pink-400 transition"
      >
        Film axtar
      </Link>
    </div>
  )

  return (
    <div className="min-h-screen text-gray-900">
      <div className="max-w-5xl mx-auto px-4 py-10">

        <h1 className="text-3xl font-bold text-center mb-8 text-white">
          ⭐ Sevimlilər
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {sevimliler.map(film => (
            <div key={film.imdbID} className="bg-white rounded-xl overflow-hidden shadow-md">
              <Link to={`/film/${film.imdbID}`}>
                <img
                  src={film.Poster !== 'N/A' ? film.Poster : '/placeholder.jpg'}
                  alt={film.Title}
                  className="w-full h-56 object-cover hover:opacity-90 transition"
                />
              </Link>
              <div className="p-3">
                <h3 className="font-bold text-sm truncate text-gray-800">
                  {film.Title}
                </h3>
                <p className="text-pink-500 text-xs font-medium mt-1">{film.Year}</p>
                <button
                  onClick={() => sil(film.imdbID)}
                  className="mt-2 w-full py-1.5 bg-red-100 text-red-500 text-xs font-bold rounded-lg hover:bg-red-200 transition"
                >
                  Sil
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Sevimliler