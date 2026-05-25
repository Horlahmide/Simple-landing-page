import FeatureCard from "./FeatureCard";

export default function FeaturesSection({ features }) {
  return (
    <section className="features-section" id="features">
      <div className="section-header">
        <h2>Powerful Features</h2>
        <p>Everything you need to manage projects efficiently</p>
      </div>
      <div className="features-grid">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
          />
        ))}
      </div>
    </section>
  );
}
