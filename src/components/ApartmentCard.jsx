import ScoreBadge from './ScoreBadge.jsx';

function ApartmentCard({ apartment, onShowDetails }) {
  return (
    <article className="apartment-card">
      {apartment.main_image && (
        <img
          className="apartment-image"
          src={import.meta.env.VITE_API_URL + '/' + apartment.main_image}
          alt={'תמונה של ' + apartment.title}
        />
      )}
      {!apartment.main_image && (
        <div className="apartment-image-placeholder" role="img" aria-label="אין תמונה לדירה">
          אין תמונה
        </div>
      )}
      <h2>{apartment.title}</h2>
      <p>{apartment.city}{apartment.neighborhood ? ', ' + apartment.neighborhood : ''}</p>
      <p>{Number(apartment.price).toLocaleString('he-IL')} ₪ לחודש</p>
      <p>{apartment.rooms} חדרים</p>
      <ScoreBadge score={apartment.score} details={apartment} />
      <button type="button" className="primary-button" onClick={() => onShowDetails(apartment)}>
        פרטי הדירה
      </button>
    </article>
  );
}

export default ApartmentCard;
