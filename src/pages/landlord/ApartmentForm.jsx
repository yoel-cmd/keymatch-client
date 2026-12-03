import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../../api/api.js';
import CitySelect from '../../components/CitySelect.jsx';
import ImageUploader from '../../components/ImageUploader.jsx';

function ApartmentForm() {
  const { id } = useParams();
  const [apartmentId, setApartmentId] = useState(id || '');
  const [title, setTitle] = useState('');
  const [city, setCity] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [address, setAddress] = useState('');
  const [rooms, setRooms] = useState('');
  const [floor, setFloor] = useState('');
  const [sizeSqm, setSizeSqm] = useState('');
  const [price, setPrice] = useState('');
  const [availableFrom, setAvailableFrom] = useState('');
  const [environment, setEnvironment] = useState('mixed');
  const [petsAllowed, setPetsAllowed] = useState(false);
  const [smokingAllowed, setSmokingAllowed] = useState(false);
  const [maxTenants, setMaxTenants] = useState('1');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState([]);
  const [imageFiles, setImageFiles] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(Boolean(id));

  function showError(err) {
    if (err.response && err.response.data && err.response.data.error) {
      setError(err.response.data.error);
      return;
    }
    setError('לא ניתן להתחבר לשרת');
  }

  function fillMainFields(apartment) {
    setTitle(apartment.title || '');
    setCity(apartment.city || '');
    setNeighborhood(apartment.neighborhood || '');
    setAddress(apartment.address || '');
    setRooms(String(apartment.rooms || ''));
    setFloor(apartment.floor === null ? '' : String(apartment.floor));
    setSizeSqm(apartment.size_sqm === null ? '' : String(apartment.size_sqm));
    setPrice(String(apartment.price || ''));
    setAvailableFrom(String(apartment.available_from).slice(0, 10));
  }

  function fillApartmentOptions(apartment) {
    setEnvironment(apartment.environment || 'mixed');
    setPetsAllowed(Number(apartment.pets_allowed) === 1);
    setSmokingAllowed(Number(apartment.smoking_allowed) === 1);
    setMaxTenants(String(apartment.max_tenants || '1'));
    setDescription(apartment.description || '');
  }

  function fillForm(apartment) {
    fillMainFields(apartment);
    fillApartmentOptions(apartment);
    setImages(apartment.images || []);
  }

  async function loadApartment() {
    try {
      const response = await api.get('/apartments/' + id);
      fillForm(response.data);
    } catch (err) {
      showError(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) {
      loadApartment();
    }
  }, [id]);

  function getFormData() {
    return {
      title: title,
      city: city,
      neighborhood: neighborhood,
      address: address,
      rooms: Number(rooms),
      floor: floor === '' ? null : Number(floor),
      sizeSqm: sizeSqm === '' ? null : Number(sizeSqm),
      price: Number(price),
      availableFrom: availableFrom,
      environment: environment,
      petsAllowed: petsAllowed,
      smokingAllowed: smokingAllowed,
      maxTenants: Number(maxTenants),
      description: description
    };
  }

  async function saveApartment() {
    if (apartmentId) {
      await api.put('/apartments/' + apartmentId, getFormData());
      return apartmentId;
    }
    const response = await api.post('/apartments', getFormData());
    setApartmentId(response.data.id);
    return response.data.id;
  }

  async function uploadImage(savedApartmentId, file) {
    const formData = new FormData();
    formData.append('image', file);
    try {
      await api.post('/apartments/' + savedApartmentId + '/images', formData);
      return true;
    } catch (err) {
      let message = 'לא ניתן להתחבר לשרת';
      if (err.response && err.response.data && err.response.data.error) {
        message = err.response.data.error;
      }
      setError('פרטי הדירה נשמרו, אך העלאת התמונות נעצרה: ' + message);
      return false;
    }
  }

  async function uploadImages(savedApartmentId) {
    for (let i = 0; i < imageFiles.length; i++) {
      const file = imageFiles[i];
      const uploaded = await uploadImage(savedApartmentId, file);
      if (!uploaded) {
        return false;
      }
      setImageFiles((currentFiles) => currentFiles.filter((currentFile) => currentFile !== file));
    }
    return true;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');
    let savedApartmentId;
    try {
      savedApartmentId = await saveApartment();
    } catch (err) {
      showError(err);
      return;
    }
    const imagesUploaded = await uploadImages(savedApartmentId);
    if (imagesUploaded) {
      setSuccess('הדירה נשמרה');
    }
  }

  if (loading) {
    return <p>טוען את פרטי הדירה...</p>;
  }

  return (
    <section className="apartment-form-page">
      <h1>{apartmentId ? 'עריכת דירה' : 'הוספת דירה'}</h1>
      <form className="apartment-form" onSubmit={handleSubmit}>
        <label>כותרת<input required value={title} onChange={(event) => setTitle(event.target.value)} /></label>
        <CitySelect value={city} onChange={(event) => setCity(event.target.value)} />
        <label>שכונה<input value={neighborhood} onChange={(event) => setNeighborhood(event.target.value)} /></label>
        <label>כתובת<input required value={address} onChange={(event) => setAddress(event.target.value)} /></label>
        <label>חדרים<input type="number" min="0.5" step="0.5" required value={rooms} onChange={(event) => setRooms(event.target.value)} /></label>
        <label>קומה<input type="number" value={floor} onChange={(event) => setFloor(event.target.value)} /></label>
        <label>גודל במ״ר<input type="number" min="1" value={sizeSqm} onChange={(event) => setSizeSqm(event.target.value)} /></label>
        <label>מחיר חודשי<input type="number" min="1" required value={price} onChange={(event) => setPrice(event.target.value)} /></label>
        <label>תאריך כניסה<input type="date" required value={availableFrom} onChange={(event) => setAvailableFrom(event.target.value)} /></label>
        <label>
          אופי הסביבה
          <select value={environment} onChange={(event) => setEnvironment(event.target.value)}>
            <option value="secular">חילונית</option>
            <option value="mixed">מעורבת</option>
            <option value="traditional">מסורתית</option>
            <option value="religious">דתית</option>
            <option value="haredi">חרדית</option>
          </select>
        </label>
        <label>מספר דיירים מקסימלי<input type="number" min="1" required value={maxTenants} onChange={(event) => setMaxTenants(event.target.value)} /></label>
        <label className="apartment-checkbox">
          <input type="checkbox" checked={petsAllowed} onChange={(event) => setPetsAllowed(event.target.checked)} />
          בעלי חיים מותרים
        </label>
        <label className="apartment-checkbox">
          <input type="checkbox" checked={smokingAllowed} onChange={(event) => setSmokingAllowed(event.target.checked)} />
          עישון מותר
        </label>
        <label>תיאור<textarea value={description} onChange={(event) => setDescription(event.target.value)} /></label>
        {images.map((image) => (
          <img
            className="apartment-image"
            key={image.id}
            src={import.meta.env.VITE_API_URL + '/' + image.file_path}
            alt="תמונה קיימת של הדירה"
          />
        ))}
        <ImageUploader files={imageFiles} onFilesChange={setImageFiles} onError={setError} />
        {error && <p className="form-error" role="alert">{error}</p>}
        {success && <p className="form-success" role="status">{success}</p>}
        <button type="submit">שמירת הדירה</button>
      </form>
      <Link to="/landlord/apartments">חזרה לדירות שלי</Link>
    </section>
  );
}

export default ApartmentForm;
