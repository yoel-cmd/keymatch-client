import { useEffect, useState } from 'react';
import api from '../../api/api.js';
import LandlordCard from '../../components/LandlordCard.jsx';

function Landlords() {
  const [landlords, setLandlords] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  function showError(err) {
    if (err.response && err.response.data && err.response.data.error) {
      setError(err.response.data.error);
      return;
    }
    setError('לא ניתן להתחבר לשרת');
  }

  async function loadLandlords() {
    try {
      const response = await api.get('/landlords');
      setLandlords(response.data);
    } catch (err) {
      showError(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLandlords();
  }, []);

  if (loading) {
    return <p>טוען את המשכירים...</p>;
  }

  return (
    <section className="landlords-page">
      <h1>משכירים ודירות</h1>
      {error && <p className="form-error" role="alert">{error}</p>}
      {landlords.length === 0 && !error && <p>לא נמצאו דירות פנויות כרגע.</p>}
      <div className="landlord-list">
        {landlords.map((landlord) => (
          <LandlordCard landlord={landlord} key={landlord.id} />
        ))}
      </div>
    </section>
  );
}

export default Landlords;
