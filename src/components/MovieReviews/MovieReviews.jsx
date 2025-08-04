import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchMovieReviews } from '../../services/api';

export default function MovieReviews() {
  const { movieId } = useParams();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getReviews = async () => {
      try {
        setLoading(true);
        const data = await fetchMovieReviews(movieId);
        setReviews(data);
      } catch (err) {
        setError('Yorumlar alınamadı.');
      } finally {
        setLoading(false);
      }
    };
    getReviews();
  }, [movieId]);

  if (loading) return <p>Yükleniyor...</p>;
  if (error) return <p>{error}</p>;
  if (reviews.length === 0) return <p>Bu filme ait yorum bulunamadı.</p>;

  return (
    <ul>
      {reviews.map(({ id, author, content }) => (
        <li key={id} style={{ marginBottom: '20px' }}>
          <p><strong>{author}:</strong></p>
          <p>{content}</p>
        </li>
      ))}
    </ul>
  );
}