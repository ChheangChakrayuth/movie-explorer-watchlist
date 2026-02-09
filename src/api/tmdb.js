import axios from "axios";

const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const tmdb = axios.create({
  baseURL: BASE_URL,
  params: { api_key: API_KEY, language: "en-US" },
});

export const getTrendingMovies = async () => (await tmdb.get("/trending/movie/week")).data.results;
export const getPopularMovies = async (page = 1) =>
  (await tmdb.get("/movie/popular", { params: { page } })).data;
export const searchMovies = async (query, page = 1) =>
  (await tmdb.get("/search/movie", { params: { query, page, include_adult: false } })).data;
export const getMovieDetails = async (id) =>
  (await tmdb.get(`/movie/${id}`, { params: { append_to_response: "credits,recommendations" } })).data;

export function assertApiKey() {
  if (!API_KEY) throw new Error("Missing TMDB API key. Add VITE_TMDB_API_KEY to .env");
}
