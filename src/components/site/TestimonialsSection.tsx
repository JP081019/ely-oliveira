type Testimonial = {
  id: string;
  attribution: string;
  quote: string;
  status: "pending" | "draft" | "approved";
  publicationAuthorized: boolean;
};

// Add only the final, authorized wording and attribution. Keep consent records private.
const testimonials: readonly Testimonial[] = [];

export function TestimonialsSection({ items = testimonials }: { items?: readonly Testimonial[] }) {
  const approved = items.filter(item =>
    item.status === "approved" && item.publicationAuthorized && item.quote.trim() && item.attribution.trim()
  );

  if (approved.length === 0) return null;

  return (
    <section className="section-space" aria-labelledby="testimonials-title">
      <div className="content-width">
        <h2 id="testimonials-title">Depoimentos</h2>
        <ul className="testimonials-list">
          {approved.map(item => (
            <li key={item.id}>
              <figure>
                <blockquote>{item.quote}</blockquote>
                <figcaption>{item.attribution}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
