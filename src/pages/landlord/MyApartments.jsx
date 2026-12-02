import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/api.js';

function MyApartments() {
  const [apartments, setApartments] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  function showError(err) {
    if (err.response && err.response.data && err.response.data.error) {
      setError(err.response.data.error);
      return;
    }
    setError('לא ניתן להתחבר לשרת');
  }

  async function loadApartments() {
    try {
      const response = await api.get('/apartments/mine');
      setApartments(response.data);
    } catch (err) {
      showError(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadApartments();
  }, []);

  function getApartmentData(apartment) {
    return {
      title: apartment.title,
      city: apartment.city,
      neighborhood: apartment.neighborhood,
      address: apartment.address,
      rooms: Number(apartment.rooms),
      floor: apartment.floor,
      sizeSqm: apartment.size_sqm,
      price: Number(apartment.price),
      availableFrom: String(apartment.available_from).slice(0, 10),
      environment: apartment.environment,
      petsAllowed: Number(apartment.pets_allowed) === 1,
      smokingAllowed: Number(apartment.smoking_allowed) === 1,
      maxTenants: Number(apartment.max_tenants),
      description: apartment.description,
      status: 'rented'
    };
  }

  async function markAsRented(apartment) {
    setError('');
    try {
      await api.put('/apartments/' + apartment.id, getApartmentData(apartment));
      await loadApartments();
    } catch (err) {
      showError(err);
    }
  }

  if (loading) {
    return <p>טוען את הדירות...</p>;
  }

  return (
    <section className="apartments-page">
      <h1>הדירות שלי</h1>
      <Link className="primary-link" to="/landlord/apartments/new">הוספת דירה</Link>
      {error && <p className="form-error" role="alert">{error}</p>}
      {apartments.length === 0 && !error && <p>עדיין לא הוספת דירות.</p>}
      <div className="apartment-list">
        {apartments.map((apartment) => (
          <article className="apartment-card" key={apartment.id}>
            {apartment.main_image && (
              <img
                className="apartment-image"
                src={import.meta.env.VITE_API_URL + '/' + apartment.main_image}
                alt={'תמונה של ' + apartment.title}
              />
            )}
            {!apartment.main_image && (
              <div className="apartment-image-placeholder" role="img" aria-label="אין תמונה לדירה">
                אין תמונה
              </div>
            )}
            <h2>{apartment.title}</h2>
            <p>{apartment.city}{apartment.neighborhood ? ', ' + apartment.neighborhood : ''}</p>
            <p>{Number(apartment.price).toLocaleString('he-IL')} ₪ לחודש</p>
            <p>{apartment.rooms} חדרים</p>
            <p>סטטוס: {apartment.status === 'rented' ? 'מושכרת' : 'פנויה'}</p>
            <p>מספר מתעניינים: {apartment.interests_count}</p>
            <div className="apartment-actions">
              <Link to={'/landlord/apartments/' + apartment.id + '/edit'}>עריכת דירה</Link>
              <Link to={'/landlord/apartments/' + apartment.id + '/interests'}>המתעניינים</Link>
              {apartment.status === 'available' && (
                <button type="button" onClick={() => markAsRented(apartment)}>סימון כמושכרת</button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default MyApartments;
