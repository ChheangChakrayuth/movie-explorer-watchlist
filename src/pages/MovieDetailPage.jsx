import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMovieDetails } from "../api/tmdb";
import { formatDate, posterUrl, score } from "../utils/formatters";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function MovieDetailPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch {
        setError("Failed to load movie details.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!movie) return <ErrorMessage message="Movie not found" />;

  return (
    <section className="detail">
      <img src={posterUrl(movie.poster_path)} alt={movie.title} />
      <div>
        <h2>{movie.title}</h2>
        <p>{formatDate(movie.release_date)} • ⭐ {score(movie.vote_average)}</p>
        <p>{movie.overview}</p>
        <p><strong>Genres:</strong> {movie.genres?.map((g) => g.name).join(", ")}</p>
        <h3>Top Cast</h3>
        <ul>
          {(movie.credits?.cast || []).slice(0, 6).map((c) => (
            <li key={c.cast_id || c.credit_id}>{c.name} as {c.character}</li>
          ))}
        </ul>
        <Link to="/">← Back</Link>
      </div>
    </section>
  );
}
