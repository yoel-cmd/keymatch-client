import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/api.js';
import ScoreBadge from '../../components/ScoreBadge.jsx';
import StatusBadge from '../../components/StatusBadge.jsx';

function Interested() {
  const { id } = useParams();
  const [interests, setInterests] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  function showError(err) {
    if (err.response && err.response.data && err.response.data.error) {
      setError(err.response.data.error);
      return;
    }
    setError('לא ניתן להתחבר לשרת');
  }

  async function loadInterests() {
    try {
      const response = await api.get('/apartments/' + id + '/interests');
      setInterests(response.data);
    } catch (err) {
      showError(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadInterests();
  }, [id]);

  async function updateStatus(interestId, status) {
    setError('');
    setUpdatingId(interestId);
    try {
      await api.patch('/interests/' + interestId + '/status', { status: status });
      await loadInterests();
    } catch (err) {
      showError(err);
    } finally {
      setUpdatingId(null);
    }
  }

  if (loading) {
    return <p>טוען את המתעניינים...</p>;
  }

  return (
    <section className="interests-page">
      <h1>מתעניינים בדירה</h1>
      {error && <p className="form-error" role="alert">{error}</p>}
      {interests.length === 0 && !error && <p>עדיין אין מתעניינים בדירה.</p>}
      <div className="interests-list">
        {interests.map((interest) => (
          <article className="interest-card" key={interest.id}>
            <div className="interest-heading">
              <h2>{interest.full_name}</h2>
              <StatusBadge status={interest.status} />
            </div>
            <ScoreBadge score={interest.score} details={interest} />
            <p>תקציב: {Number(interest.budget).toLocaleString('he-IL')} ₪</p>
            <p>תאריך כניסה: {String(interest.move_in_date).slice(0, 10)}</p>
            <p>גודל משק הבית: {interest.household_size}</p>
            <p>מספר ילדים: {interest.children_count}</p>
            <p>בעלי חיים: {Number(interest.has_pets) === 1 ? 'כן' : 'לא'}</p>
            <p>עישון: {Number(interest.smoker) === 1 ? 'כן' : 'לא'}</p>
            {interest.occupation && <p>עיסוק: {interest.occupation}</p>}
            {interest.about && <p>על עצמי: {interest.about}</p>}
            {interest.phone && <p>טלפון: {interest.phone}</p>}
            {interest.status === 'pending' && (
              <div className="interest-actions">
                <button
                  type="button"
                  className="primary-button"
                  disabled={updatingId === interest.id}
                  onClick={() => updateStatus(interest.id, 'matched')}
                >
                  מאץ'
                </button>
                <button
                  type="button"
                  className="primary-button reject-button"
                  disabled={updatingId === interest.id}
                  onClick={() => updateStatus(interest.id, 'rejected')}
                >
                  לא מתאים
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Interested;
