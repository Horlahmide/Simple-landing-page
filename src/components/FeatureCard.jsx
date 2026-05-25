export default function FeatureCard({ title, description, icon }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">
        <span className="material-symbols-rounded">{icon}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
