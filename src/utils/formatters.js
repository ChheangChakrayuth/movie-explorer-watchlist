export const posterUrl = (path) =>
  path ? `https://image.tmdb.org/t/p/w500${path}` : "https://placehold.co/500x750?text=No+Image";

export const formatDate = (date) => (date ? new Date(date).toLocaleDateString() : "Unknown");
export const score = (vote) => (vote ? `${vote.toFixed(1)} / 10` : "N/A");
