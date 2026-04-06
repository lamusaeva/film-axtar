import { Link } from 'react-router-dom'

function FilmKarti({ film }) {
  return (
    <Link to={`/film/${film.imdbID}`}>
      <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:scale-105 transition duration-300 cursor-pointer">
        <img
          src={film.Poster !== 'N/A' ? film.Poster : '/placeholder.jpg'}
          alt={film.Title}
          className="w-full h-64 object-cover"
        />
        <div className="p-3">
          <h3 className="font-bold text-sm truncate text-gray-800">
            {film.Title}
          </h3>
          <p className="text-pink-500 text-xs font-medium mt-1">{film.Year}</p>
        </div>
      </div>
    </Link>
  )
}

export default FilmKarti