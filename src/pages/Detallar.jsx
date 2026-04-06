import { useParams, useNavigate } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { useSevimli } from '../hooks/useSevimli'
import Yuklenir from '../components/Yuklenir'
import Xeta from '../components/Xeta'

function Detallar() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { elave, sil, varmi } = useSevimli()

  const [data, xeta, yuklenir] = useFetch(
    `https://www.omdbapi.com/?i=${id}&apikey=${import.meta.env.VITE_OMDB_KEY}`
  )


if (yuklenir) return <Yuklenir />
if (xeta) return <Xeta mesaj={xeta} />

  const sevimlidirmi = varmi(id)

  return (
    <div className="min-h-screen text-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-10">

        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-purple-600 hover:text-purple-400 font-medium transition"
        >
          ← Geri
        </button>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="flex flex-col md:flex-row">
            <img
              src={data.Poster !== 'N/A' ? data.Poster : '/placeholder.jpg'}
              alt={data.Title}
              className="w-full md:w-64 object-cover"
            />

            <div className="p-6 flex flex-col gap-4">
              <h1 className="text-3xl font-bold text-gray-800">{data.Title}</h1>

              <div className="flex gap-2 flex-wrap">
                <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-sm font-bold">
                  {data.Year}
                </span>
                <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm">
                  {data.Runtime}
                </span>
                <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                  {data.Rated}
                </span>
              </div>

              <p className="text-gray-500 leading-relaxed text-sm">{data.Plot}</p>

              <div className="text-sm flex flex-col gap-2">
                <p><span className="font-bold text-gray-700">Janr:</span> {data.Genre}</p>
                <p><span className="font-bold text-gray-700">Rejissor:</span> {data.Director}</p>
                <p><span className="font-bold text-gray-700">Aktyorlar:</span> {data.Actors}</p>
                <p className="text-yellow-500 font-bold text-base">⭐ {data.imdbRating} / 10</p>
              </div>

              <button
                onClick={() => sevimlidirmi ? sil(id) : elave(data)}
                className={`mt-auto px-6 py-3 rounded-xl font-bold transition shadow-sm ${sevimlidirmi
                    ? 'bg-red-100 text-red-500 hover:bg-red-200'
                    : 'bg-pink-500 text-white hover:bg-pink-400'
                  }`}
              >
                {sevimlidirmi ? '❤️ Sevimlilərdən sil' : '🤍 Sevimlilərə əlavə et'}
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Detallar