export default function CTASection({ heading, text, buttonText }) {
  return (
    <section className="cta-section" id="cta">
      <div className="cta-content">
        <h2>{heading}</h2>
        <p>{text}</p>
        <button className="cta-button primary">{buttonText}</button>
      </div>
    </section>
  );
}
