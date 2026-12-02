import { Link } from 'react-router-dom';

function LandlordCard({ landlord }) {
  return (
    <Link className="landlord-card" to={'/landlords/' + landlord.id}>
      {landlord.profile_image && (
        <img
          className="landlord-card-image"
          src={import.meta.env.VITE_API_URL + '/' + landlord.profile_image}
          alt={'תמונת הפרופיל של ' + landlord.full_name}
        />
      )}
      {!landlord.profile_image && (
        <div className="landlord-image-placeholder" role="img" aria-label="אין תמונת פרופיל">
          אין תמונה
        </div>
      )}
      <h2>{landlord.full_name}</h2>
      <p>{landlord.about || 'המשכיר עדיין לא הוסיף מידע על עצמו.'}</p>
      <p>דירות פנויות: {landlord.apartments_count}</p>
      <p>ציון ההתאמה הגבוה: {landlord.bestScore}</p>
    </Link>
  );
}

export default LandlordCard;
