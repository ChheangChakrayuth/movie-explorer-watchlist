import MovieCard from "./MovieCard";

export default function MovieGrid({ movies = [] }) {
  if (!movies.length) return <p className="center-state">No movies found.</p>;
  return (
    <section className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </section>
  );
}
