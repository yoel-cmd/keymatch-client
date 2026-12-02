import { useState } from 'react';

function ScoreBadge({ score, details }) {
  const [showDetails, setShowDetails] = useState(false);
  const value = Number(score) || 0;
  let color = 'score-low';

  if (value >= 80) {
    color = 'score-high';
  } else if (value >= 50) {
    color = 'score-medium';
  }

  function toggleDetails() {
    setShowDetails(!showDetails);
  }

  return (
    <div className="score-badge-container">
      <button
        type="button"
        className={'score-badge ' + color}
        onClick={toggleDetails}
        aria-expanded={showDetails}
      >
        ציון התאמה: {value}
      </button>
      {showDetails && details && (
        <ul className="score-details">
          <li>תקציב: {details.score_budget}</li>
          <li>אזור: {details.score_area}</li>
          <li>תאריך: {details.score_date}</li>
          <li>סביבה: {details.score_env}</li>
          <li>גודל משפחה: {details.score_family}</li>
        </ul>
      )}
    </div>
  );
}

export default ScoreBadge;
