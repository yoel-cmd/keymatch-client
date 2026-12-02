import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../../api/api.js';
import ApartmentCard from '../../components/ApartmentCard.jsx';

function LandlordPage() {
  const { id } = useParams();
  const [landlord, setLandlord] = useState(null);
  const [selectedApartment, setSelectedApartment] = useState(null);
  const [apartmentDetails, setApartmentDetails] = useState(null);
  const [sentInterestIds, setSentInterestIds] = useState([]);
  const [error, setError] = useState('');
  const [detailsError, setDetailsError] = useState('');
  const [interestError, setInterestError] = useState('');
  const [interestSuccess, setInterestSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [interestLoading, setInterestLoading] = useState(false);

  function getErrorMessage(err) {
    if (err.response && err.response.data && err.response.data.error) {
      return err.response.data.error;
    }
    return 'לא ניתן להתחבר לשרת';
  }

  async function loadLandlord() {
    try {
      const response = await api.get('/landlords/' + id);
      setLandlord(response.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLandlord();
  }, [id]);

  async function openApartmentDetails(apartment) {
    setSelectedApartment(apartment);
    setApartmentDetails(null);
    setDetailsError('');
    setInterestError('');
    setInterestSuccess('');
    setDetailsLoading(true);
    try {
      const response = await api.get('/apartments/' + apartment.id);
      setApartmentDetails(response.data);
    } catch (err) {
      setDetailsError(getErrorMessage(err));
    } finally {
      setDetailsLoading(false);
    }
  }

  function closeApartmentDetails() {
    setSelectedApartment(null);
    setApartmentDetails(null);
  }

  function hasSentInterest(apartmentId) {
    return sentInterestIds.includes(apartmentId);
  }

  function getInterestButtonText(apartmentId) {
    if (interestLoading) {
      return 'שולח...';
    }
    if (hasSentInterest(apartmentId)) {
      return 'נשלח';
    }
    return 'מעוניין';
  }

  async function sendInterest() {
    setInterestError('');
    setInterestSuccess('');
    setInterestLoading(true);
    try {
      await api.post('/interests', { apartmentId: selectedApartment.id });
      setSentInterestIds(sentInterestIds.concat(selectedApartment.id));
      setInterestSuccess('הבקשה נשלחה למשכיר');
    } catch (err) {
      if (err.response && err.response.status === 409) {
        setSentInterestIds(sentInterestIds.concat(selectedApartment.id));
      }
      setInterestError(getErrorMessage(err));
    } finally {
      setInterestLoading(false);
    }
  }

  function getEnvironmentName(environment) {
    const names = {
      secular: 'חילונית',
      mixed: 'מעורבת',
      traditional: 'מסורתית',
      religious: 'דתית',
      haredi: 'חרדית'
    };
    return names[environment] || 'לא צוין';
  }

  if (loading) {
    return <p>טוען את דף המשכיר...</p>;
  }

  if (error) {
    return <p className="form-error" role="alert">{error}</p>;
  }

  if (!landlord) {
    return <p>המשכיר לא נמצא.</p>;
  }

  return (
    <section className="landlord-page">
      <Link to="/landlords">חזרה לרשימת המשכירים</Link>
      <div className="landlord-profile">
        {landlord.profile_image && (
          <img
            className="landlord-profile-image"
            src={import.meta.env.VITE_API_URL + '/' + landlord.profile_image}
            alt={'תמונת הפרופיל של ' + landlord.full_name}
          />
        )}
        <h1>{landlord.full_name}</h1>
        <p>{landlord.about || 'המשכיר עדיין לא הוסיף מידע על עצמו.'}</p>
      </div>
      <h2>הדירות הפנויות</h2>
      {landlord.apartments.length === 0 && <p>אין למשכיר דירות פנויות כרגע.</p>}
      <div className="apartment-list">
        {landlord.apartments.map((apartment) => (
          <ApartmentCard
            apartment={apartment}
            key={apartment.id}
            onShowDetails={openApartmentDetails}
          />
        ))}
      </div>

      {selectedApartment && (
        <div className="apartment-modal-backdrop">
          <section className="apartment-modal" role="dialog" aria-modal="true" aria-labelledby="apartment-modal-title">
            <button type="button" className="modal-close" onClick={closeApartmentDetails}>סגירה</button>
            {detailsLoading && <p>טוען את פרטי הדירה...</p>}
            {detailsError && <p className="form-error" role="alert">{detailsError}</p>}
            {apartmentDetails && (
              <>
                <h2 id="apartment-modal-title">{apartmentDetails.title}</h2>
                <div className="apartment-detail-images">
                  {apartmentDetails.images.map((image) => (
                    <img
                      key={image.id}
                      src={import.meta.env.VITE_API_URL + '/' + image.file_path}
                      alt={'תמונה של ' + apartmentDetails.title}
                    />
                  ))}
                  {apartmentDetails.images.length === 0 && (
                    <div className="apartment-image-placeholder">אין תמונות לדירה</div>
                  )}
                </div>
                <p>{apartmentDetails.city}{apartmentDetails.neighborhood ? ', ' + apartmentDetails.neighborhood : ''}</p>
                <p>כתובת: {apartmentDetails.address}</p>
                <p>{Number(apartmentDetails.price).toLocaleString('he-IL')} ₪ לחודש</p>
                <p>חדרים: {apartmentDetails.rooms}</p>
                <p>קומה: {apartmentDetails.floor || 'לא צוין'}</p>
                <p>שטח: {apartmentDetails.size_sqm ? apartmentDetails.size_sqm + ' מ"ר' : 'לא צוין'}</p>
                <p>פנויה מתאריך: {String(apartmentDetails.available_from).slice(0, 10)}</p>
                <p>אופי הסביבה: {getEnvironmentName(apartmentDetails.environment)}</p>
                <p>בעלי חיים: {Number(apartmentDetails.pets_allowed) === 1 ? 'מותר' : 'לא מותר'}</p>
                <p>עישון: {Number(apartmentDetails.smoking_allowed) === 1 ? 'מותר' : 'לא מותר'}</p>
                <p>מספר דיירים מקסימלי: {apartmentDetails.max_tenants}</p>
                {apartmentDetails.description && <p>{apartmentDetails.description}</p>}
                {interestError && <p className="form-error" role="alert">{interestError}</p>}
                {interestError === 'יש למלא פרופיל לפני שמביעים עניין' && (
                  <Link to="/profile">למעבר למילוי הפרופיל</Link>
                )}
                {interestSuccess && <p className="form-success" role="status">{interestSuccess}</p>}
                <button
                  type="button"
                  className="primary-button"
                  onClick={sendInterest}
                  disabled={interestLoading || hasSentInterest(selectedApartment.id)}
                >
                  {getInterestButtonText(selectedApartment.id)}
                </button>
              </>
            )}
          </section>
        </div>
      )}
    </section>
  );
}

export default LandlordPage;
