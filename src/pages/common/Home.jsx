import { useContext } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';

function Home() {
  const { user } = useContext(AuthContext);

  if (user) {
    if (user.role === 'landlord') {
      return <Navigate to="/landlord/apartments" replace />;
    }

    return <Navigate to="/landlords" replace />;
  }

  return (
    <section className="home-page">
      <h1>מוצאים את ההתאמה הנכונה</h1>
      <p>KeyMatch עוזרת למשכירים ולמחפשי דירות למצוא התאמה טובה.</p>
      <div className="home-actions">
        <Link to="/register?role=landlord">אני משכיר</Link>
        <Link to="/register?role=renter">אני מחפש דירה</Link>
      </div>
    </section>
  );
}

export default Home;
