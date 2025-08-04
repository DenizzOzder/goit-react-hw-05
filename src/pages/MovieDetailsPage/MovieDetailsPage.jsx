import { useParams, useLocation, Link, Outlet } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { fetchMovieDetails } from '../../services/api';

export default function MovieDetailsPage() {
  const { movieId } = useParams();
  const location = useLocation();
  const backLinkRef = useRef(location.state?.from || '/movies');

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getMovieDetails = async () => {
      try {
        setLoading(true);
        const data = await fetchMovieDetails(movieId);
        setMovie(data);
      } catch (err) {
        setError('Film detayları alınamadı.');
      } finally {
        setLoading(false);
      }
    };
    getMovieDetails();
  }, [movieId]);

  if (loading) return <p>Yükleniyor...</p>;
  if (error) return <p>{error}</p>;
  if (!movie) return null;

  const { title, overview, poster_path, release_date, vote_average, genres } = movie;

  return (
    <div>
      <Link to={backLinkRef.current}>← Go back</Link>
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        {poster_path && (
          <img
            src={`https://image.tmdb.org/t/p/w300${poster_path}`}
            alt={title}
            width={200}
          />
        )}
        <div>
          <h2>
            {title} ({release_date?.slice(0, 4)})
          </h2>
          <p><strong>User Score:</strong> {Math.round(vote_average * 10)}%</p>
          <p><strong>Overview:</strong> {overview}</p>
          <p>
            <strong>Genres:</strong>{' '}
            {genres && genres.map(genre => genre.name).join(', ')}
          </p>
        </div>
      </div>

      <hr />

      <h3>Ek Bilgiler</h3>
      <ul>
        <li>
          <Link to="cast">Oyuncular</Link>
        </li>
        <li>
          <Link to="reviews">Yorumlar</Link>
        </li>
      </ul>

      <hr />
      <Outlet />
    </div>
  );
}