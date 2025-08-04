import axios from 'axios';

const BASE_URL = 'https://api.themoviedb.org/3';
const ACCESS_TOKEN = 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzYjNlNDc2NjVlNzZkODRlMWViMWMwYmFkY2UxNDViZSIsIm5iZiI6MTc1NDI5MjQ2MC4xODksInN1YiI6IjY4OTA2MGVjYzU1NTdjYWUzOTExZGMyMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.ci0OMkwJ0s6X_DmQiP6Adskk7yP8DnL2ycjbRUi4ka4'; // Değiştir

const options = {
  headers: {
    Authorization: ACCESS_TOKEN,
  },
};

export const fetchTrendingMovies = async () => {
  const res = await axios.get(`${BASE_URL}/trending/movie/day`, options);
  return res.data.results;
};

export const searchMovies = async query => {
  const res = await axios.get(`${BASE_URL}/search/movie?query=${query}`, options);
  return res.data.results;
};

export const fetchMovieDetails = async movieId => {
  const res = await axios.get(`${BASE_URL}/movie/${movieId}`, options);
  return res.data;
};

export const fetchMovieCast = async movieId => {
  const res = await axios.get(`${BASE_URL}/movie/${movieId}/credits`, options);
  return res.data.cast;
};

export const fetchMovieReviews = async movieId => {
  const res = await axios.get(`${BASE_URL}/movie/${movieId}/reviews`, options);
  return res.data.results;
};