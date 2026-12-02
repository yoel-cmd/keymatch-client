import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="תפריט ראשי">
        <Link className="site-logo" to="/">KeyMatch</Link>
        {!user && (
          <div className="nav-links">
            <Link to="/">דף הבית</Link>
            <Link to="/login">התחברות</Link>
            <Link to="/register">הרשמה</Link>
          </div>
        )}
        {user && (
          <div className="nav-links">
            {user.role === 'landlord' && <Link to="/landlord/apartments">הדירות שלי</Link>}
            {user.role === 'renter' && <Link to="/landlords">חיפוש דירות</Link>}
            {user.role === 'renter' && <Link to="/my-interests">ההתעניינויות שלי</Link>}
            <Link to="/profile">הפרופיל שלי</Link>
            <button type="button" onClick={logout}>התנתקות</button>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
