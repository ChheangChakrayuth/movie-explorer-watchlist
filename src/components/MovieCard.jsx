import { memo } from "react";
import { Link } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";
import { formatDate, posterUrl, score } from "../utils/formatters";

function MovieCard({ movie }) {
  const { addMovie, removeMovie, isSaved } = useWatchlist();
  const saved = isSaved(movie.id);

  return (
    <article className="movie-card">
      <img src={posterUrl(movie.poster_path)} alt={movie.title} loading="lazy" />
      <div className="movie-body">
        <h3>{movie.title}</h3>
        <p>{formatDate(movie.release_date)} • ⭐ {score(movie.vote_average)}</p>
        <div className="actions">
          <Link to={`/movie/${movie.id}`}>Details</Link>
          {saved ? (
            <button onClick={() => removeMovie(movie.id)} className="danger">Remove</button>
          ) : (
            <button onClick={() => addMovie(movie)}>Save</button>
          )}
        </div>
      </div>
    </article>
  );
}

export default memo(MovieCard);
