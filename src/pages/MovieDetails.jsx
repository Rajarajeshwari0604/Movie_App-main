import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"

const API_KEY = import.meta.env.VITE_TMDB_API_KEY

function MovieDetails() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`)
      .then(res => res.json())
      .then(data => setMovie(data))
  }, [id])

  if (!movie) return <p>Loading...</p>

  return (
    <div style={{ padding: "20px" }}>
      <h1>{movie.title}</h1>
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        width="300"
      />
      <p>{movie.overview}</p>
      <p>⭐ Rating: {movie.vote_average}</p>
    </div>
  )
}

export default MovieDetails
