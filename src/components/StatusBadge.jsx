function StatusBadge({ status }) {
  let label = 'סטטוס לא ידוע';
  let color = 'status-unknown';

  if (status === 'pending') {
    label = 'ממתין';
    color = 'status-pending';
  } else if (status === 'matched') {
    label = "מאץ'";
    color = 'status-matched';
  } else if (status === 'rejected') {
    label = 'נדחה';
    color = 'status-rejected';
  }

  return <span className={'status-badge ' + color}>{label}</span>;
}

export default StatusBadge;
