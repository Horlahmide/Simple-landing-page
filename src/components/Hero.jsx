export default function Hero({ title, description, buttonText }) {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>{title}</h1>
        <p>{description}</p>
        <button className="cta-button">{buttonText}</button>
      </div>
    </section>
  );
}
