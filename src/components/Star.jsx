export default function Star({ filled }) {
  return (
    <svg width="46" height="46" viewBox="0 0 24 24" aria-label="favorite">
      <path
        d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
        fill={filled ? "#f4c542" : "#ffffff"}
        stroke="#000"
        strokeWidth="1.2"
      />
    </svg>
  );
}
