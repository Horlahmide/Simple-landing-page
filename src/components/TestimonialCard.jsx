export default function TestimonialCard({ name, role, message, image }) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-stars">
        <span className="material-symbols-rounded">star</span>
        <span className="material-symbols-rounded">star</span>
        <span className="material-symbols-rounded">star</span>
        <span className="material-symbols-rounded">star</span>
        <span className="material-symbols-rounded">star</span>
      </div>
      <p className="testimonial-message">"{message}"</p>
      <div className="testimonial-author">
        {image && <img src={image} alt={name} className="testimonial-avatar" />}
        <div className="testimonial-info">
          <h4>{name}</h4>
          <p>{role}</p>
        </div>
      </div>
    </div>
  );
}
