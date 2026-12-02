import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/api.js';

function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(() => {
    const selectedRole = new URLSearchParams(window.location.search).get('role');

    if (selectedRole === 'landlord' || selectedRole === 'renter') {
      return selectedRole;
    }

    return '';
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function getValidationError() {
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      return 'יש למלא שם, אימייל וטלפון';
    }
    if (!email.includes('@')) {
      return 'כתובת האימייל אינה תקינה';
    }
    if (password.length < 8) {
      return 'הסיסמה צריכה להכיל לפחות 8 תווים';
    }
    if (role !== 'landlord' && role !== 'renter') {
      return 'יש לבחור אם רוצים להשכיר או לחפש דירה';
    }
    return '';
  }

  function showServerError(err) {
    if (err.response && err.response.data && err.response.data.error) {
      setError(err.response.data.error);
      return;
    }

    setError('לא ניתן להתחבר לשרת');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');

    const validationError = getValidationError();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      await api.post('/auth/register', { fullName: fullName, email: email, phone: phone, password: password, role: role });
      setSuccess('ההרשמה הושלמה. אפשר להתחבר עכשיו.');
    } catch (err) {
      showServerError(err);
    }
  }

  return (
    <section className="auth-form">
      <h1>הרשמה</h1>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          שם מלא
          <input value={fullName} onChange={(event) => setFullName(event.target.value)} />
        </label>
        <label>
          אימייל
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          טלפון
          <input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} />
        </label>
        <label>
          סיסמה
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        </label>
        <label>
          תפקיד
          <select value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="">בחירת תפקיד</option>
            <option value="landlord">אני משכיר</option>
            <option value="renter">אני מחפש דירה</option>
          </select>
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        {success && <p className="form-success" role="status">{success}</p>}
        <button type="submit">יצירת חשבון</button>
        <p>כבר נרשמת? <Link to="/login">התחברות</Link></p>
      </form>
    </section>
  );
}

export default Register;
