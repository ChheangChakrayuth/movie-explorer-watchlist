import { useEffect, useState } from "react";
import { assertApiKey, getTrendingMovies } from "../api/tmdb";
import MovieGrid from "../components/MovieGrid";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        assertApiKey();
        const data = await getTrendingMovies();
        setMovies(data);
      } catch (e) {
        setError(e.message || "Failed to load movies.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <>
      <h2>Trending This Week</h2>
      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && <MovieGrid movies={movies} />}
    </>
  );
}
