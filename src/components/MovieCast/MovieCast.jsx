import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchMovieCast } from '../../services/api';

export default function MovieCast() {
  const { movieId } = useParams();
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getCast = async () => {
      try {
        setLoading(true);
        const data = await fetchMovieCast(movieId);
        setCast(data);
      } catch (err) {
        setError('Oyuncu bilgileri alınamadı.');
      } finally {
        setLoading(false);
      }
    };
    getCast();
  }, [movieId]);

  if (loading) return <p>Yükleniyor...</p>;
  if (error) return <p>{error}</p>;
  if (cast.length === 0) return <p>Oyuncu bilgisi bulunamadı.</p>;

  return (
    <ul>
      {cast.map(({ id, name, character, profile_path }) => (
        <li key={id} style={{ marginBottom: '20px' }}>
          {profile_path && (
            <img
              src={`https://image.tmdb.org/t/p/w200${profile_path}`}
              alt={name}
              width={100}
            />
          )}
          <p><strong>{name}</strong></p>
          <p>Karakter: {character || '-'}</p>
        </li>
      ))}
    </ul>
  );
}