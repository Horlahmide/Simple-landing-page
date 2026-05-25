import TestimonialCard from "./TestimonialCard";

export default function TestimonialsSection({ testimonials }) {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="section-header">
        <h2>What Our Users Say</h2>
        <p>Join thousands of satisfied customers</p>
      </div>
      <div className="testimonials-grid">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard
            key={index}
            name={testimonial.name}
            role={testimonial.role}
            message={testimonial.message}
            image={testimonial.image}
          />
        ))}
      </div>
    </section>
  );
}
