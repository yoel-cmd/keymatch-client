import axios from 'axios';

const CITIES_URL = 'https://data.gov.il/api/3/action/datastore_search?resource_id=5c78e9fa-c2e2-4771-93ff-7f400a12f7ba&limit=1500';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL + '/api'
});

export async function getCities() {
  const response = await axios.get(CITIES_URL);
  const records = response.data.result.records;
  const cities = [];

  records.forEach((record) => {
    const name = String(record['שם_ישוב'] || '').trim();
    if (name && name !== 'לא רשום') {
      cities.push(name);
    }
  });

  cities.sort((first, second) => first.localeCompare(second, 'he'));
  return cities;
}

api.interceptors.request.use(function (config) {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = 'Bearer ' + token;
  }

  return config;
});

api.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    if (
      error.response &&
      error.response.status === 401 &&
      error.config &&
      error.config.url !== '/auth/login'
    ) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

export default api;
