export default function Card({ title, value }) {
  return (
    <div className="card">
      <div className="metric-value">₹{value}</div>
      <div className="metric-label">{title}</div>
    </div>
  );
}