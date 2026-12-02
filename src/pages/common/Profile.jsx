import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext.jsx';
import api from '../../api/api.js';

function Profile() {
  const { user } = useContext(AuthContext);
  const [about, setAbout] = useState('');
  const [profileImage, setProfileImage] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [budget, setBudget] = useState('');
  const [city, setCity] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [moveInDate, setMoveInDate] = useState('');
  const [householdSize, setHouseholdSize] = useState('1');
  const [childrenCount, setChildrenCount] = useState('0');
  const [preferredEnv, setPreferredEnv] = useState('');
  const [hasPets, setHasPets] = useState(false);
  const [smoker, setSmoker] = useState(false);
  const [occupation, setOccupation] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  function showError(err) {
    if (err.response && err.response.data && err.response.data.error) {
      setError(err.response.data.error);
      return;
    }
    setError('לא ניתן להתחבר לשרת');
  }

  function fillRenterFields(profile) {
    setBudget(profile.budget || '');
    setCity(profile.city || '');
    setNeighborhood(profile.neighborhood || '');
    setMoveInDate(profile.move_in_date ? String(profile.move_in_date).slice(0, 10) : '');
    setHouseholdSize(String(profile.household_size || 1));
    setChildrenCount(String(profile.children_count || 0));
    setPreferredEnv(profile.preferred_env || '');
    setHasPets(Number(profile.has_pets) === 1);
    setSmoker(Number(profile.smoker) === 1);
    setOccupation(profile.occupation || '');
    setAbout(profile.about || '');
  }

  async function loadProfile() {
    try {
      const response = await api.get('/profile');
      const profile = response.data.profile;
      if (user.role === 'landlord' && profile) {
        setAbout(profile.about || '');
        setProfileImage(profile.profile_image || '');
      }
      if (user.role === 'renter' && profile) {
        fillRenterFields(profile);
      }
    } catch (err) {
      showError(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProfile();
  }, []);

  function getProfileData() {
    const profile = { about: about };
    if (user.role === 'renter') {
      profile.budget = Number(budget);
      profile.city = city;
      profile.neighborhood = neighborhood;
      profile.moveInDate = moveInDate;
      profile.householdSize = Number(householdSize);
      profile.childrenCount = Number(childrenCount);
      profile.preferredEnv = preferredEnv;
      profile.hasPets = hasPets;
      profile.smoker = smoker;
      profile.occupation = occupation;
    }
    return profile;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');

    try {
      await api.put('/profile', getProfileData());
      setSuccess('הפרופיל נשמר');
    } catch (err) {
      showError(err);
    }
  }

  async function handleImageUpload(event) {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!imageFile) {
      setError('יש לבחור תמונה');
      return;
    }

    const formData = new FormData();
    formData.append('image', imageFile);
    try {
      const response = await api.post('/profile/image', formData);
      setProfileImage(response.data.profileImage);
      setSuccess('תמונת הפרופיל נשמרה');
    } catch (err) {
      showError(err);
    }
  }

  if (loading) {
    return <p>טוען את הפרופיל...</p>;
  }

  return (
    <section className="profile-page">
      <h1>הפרופיל שלי</h1>
      {user.role === 'landlord' && (
        <>
          {profileImage && (
            <img
              className="profile-image"
              src={import.meta.env.VITE_API_URL + '/' + profileImage}
              alt="תמונת הפרופיל"
            />
          )}
          <form className="profile-form" onSubmit={handleImageUpload}>
            <label>
              תמונת פרופיל
              <input
                type="file"
                accept="image/jpeg,image/png"
                onChange={(event) => setImageFile(event.target.files[0] || null)}
              />
            </label>
            <button type="submit">שמירת תמונה</button>
          </form>
        </>
      )}
      <form className="profile-form" onSubmit={handleSubmit}>
        {user.role === 'renter' && (
          <>
            <label>
              תקציב חודשי
              <input type="number" min="1" required value={budget} onChange={(event) => setBudget(event.target.value)} />
            </label>
            <label>
              עיר
              <input required value={city} onChange={(event) => setCity(event.target.value)} />
            </label>
            <label>
              שכונה
              <input value={neighborhood} onChange={(event) => setNeighborhood(event.target.value)} />
            </label>
            <label>
              תאריך כניסה
              <input type="date" required value={moveInDate} onChange={(event) => setMoveInDate(event.target.value)} />
            </label>
            <label>
              מספר נפשות
              <input type="number" min="1" value={householdSize} onChange={(event) => setHouseholdSize(event.target.value)} />
            </label>
            <label>
              מספר ילדים
              <input type="number" min="0" value={childrenCount} onChange={(event) => setChildrenCount(event.target.value)} />
            </label>
            <label>
              אופי הסביבה
              <select value={preferredEnv} onChange={(event) => setPreferredEnv(event.target.value)}>
                <option value="">אין העדפה</option>
                <option value="secular">חילונית</option>
                <option value="mixed">מעורבת</option>
                <option value="traditional">מסורתית</option>
                <option value="religious">דתית</option>
                <option value="haredi">חרדית</option>
              </select>
            </label>
            <label className="profile-checkbox">
              <input type="checkbox" checked={hasPets} onChange={(event) => setHasPets(event.target.checked)} />
              יש בעלי חיים
            </label>
            <label className="profile-checkbox">
              <input type="checkbox" checked={smoker} onChange={(event) => setSmoker(event.target.checked)} />
              מעשן
            </label>
            <label>
              עיסוק
              <input value={occupation} onChange={(event) => setOccupation(event.target.value)} />
            </label>
          </>
        )}
        <label>
          {user.role === 'landlord' ? 'כמה מילים עליי' : 'קצת עליי'}
          <textarea value={about} onChange={(event) => setAbout(event.target.value)} />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        {success && <p className="form-success" role="status">{success}</p>}
        <button type="submit">שמירת הפרופיל</button>
      </form>
    </section>
  );
}

export default Profile;
