import { useEffect, useState } from 'react';
import { getCities } from '../api/api.js';

function CitySelect({ value, onChange }) {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    async function loadCities() {
      try {
        const cityNames = await getCities();
        setCities(cityNames);
      } catch {
        setLoadError('לא הצלחנו לטעון את רשימת הערים');
      } finally {
        setLoading(false);
      }
    }

    loadCities();
  }, []);

  if (loadError) {
    return (
      <label>
        עיר
        <input required value={value} onChange={onChange} />
        <span className="form-error" role="alert">{loadError}</span>
      </label>
    );
  }

  return (
    <label>
      עיר
      <select required disabled={loading} value={value} onChange={onChange}>
        <option value="">בחרו עיר</option>
        {cities.map((city) => (
          <option value={city} key={city}>{city}</option>
        ))}
      </select>
    </label>
  );
}

export default CitySelect;
