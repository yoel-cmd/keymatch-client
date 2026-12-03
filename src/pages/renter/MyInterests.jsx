import { useEffect, useState } from 'react';
import api from '../../api/api.js';
import StatusBadge from '../../components/StatusBadge.jsx';

function MyInterests() {
  const [interests, setInterests] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  function showError(err) {
    if (err.response && err.response.data && err.response.data.error) {
      setError(err.response.data.error);
      return;
    }
    setError('לא ניתן להתחבר לשרת');
  }

  async function loadInterests() {
    try {
      const response = await api.get('/interests/mine');
      setInterests(response.data);
    } catch (err) {
      showError(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadInterests();
  }, []);

  if (loading) {
    return <p>טוען את ההתעניינויות...</p>;
  }

  return (
    <section className="interests-page">
      <h1>ההתעניינויות שלי</h1>
      {error && <p className="form-error" role="alert">{error}</p>}
      {interests.length === 0 && !error && <p>עדיין לא הבעת עניין בדירות.</p>}
      <div className="interests-list">
        {interests.map((interest) => (
          <article className="interest-card" key={interest.id}>
            <div className="interest-heading">
              <h2>{interest.title}</h2>
              <StatusBadge status={interest.status} />
            </div>
            <p>{interest.city}{interest.neighborhood ? ', ' + interest.neighborhood : ''}</p>
            <p>{Number(interest.price).toLocaleString('he-IL')} ₪ לחודש</p>
            {interest.status === 'matched' && (
              <div>
                <p>המשכיר: {interest.landlord_name}</p>
                {interest.landlord_phone && <p>טלפון: {interest.landlord_phone}</p>}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default MyInterests;
