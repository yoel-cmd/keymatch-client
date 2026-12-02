import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';
import api from '../../api/api.js';

function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await api.post('/auth/login', { email: email, password: password });
      login(response.data.token, response.data.user);
      setSuccess('התחברת בהצלחה');
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError('לא ניתן להתחבר לשרת');
      }
    }
  }

  return (
    <section className="auth-form">
      <h1>התחברות</h1>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          אימייל
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          סיסמה
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        {success && <p className="form-success" role="status">{success}</p>}
        <button type="submit">התחברות</button>
        <p>אין לך חשבון? <Link to="/register">הרשמה</Link></p>
      </form>
    </section>
  );
}

export default Login;
