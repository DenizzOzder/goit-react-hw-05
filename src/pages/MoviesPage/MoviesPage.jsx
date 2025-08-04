import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchMovies } from '../../services/api';
import MovieList from '../../components/MovieList/MovieList';

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const query = searchParams.get('query') || '';

  useEffect(() => {
    if (!query) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await searchMovies(query);
        setMovies(data);
      } catch (err) {
        setError('Filmler alınamadı.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [query]);

  const handleSubmit = e => {
    e.preventDefault();
    const form = e.target;
    const searchValue = form.elements.search.value.trim();
    if (searchValue) {
      setSearchParams({ query: searchValue });
      form.reset();
    }
  };

  return (
    <div>
      <h1>Film Ara</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" name="search" placeholder="Film ismi girin..." />
        <button type="submit">Ara</button>
      </form>

      {loading && <p>Yükleniyor...</p>}
      {error && <p>{error}</p>}
      {movies.length > 0 && <MovieList movies={movies} />}
    </div>
  );
}