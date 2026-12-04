type ReviewsProps = {
  productName: string;
  rating: number;
};

const reviews = [
  {
    name: "Jordan M.",
    detail: "Sample note",
    quote: "Thoughtfully made and easy to bring along. It has earned a spot in my everyday kit.",
  },
  {
    name: "Taylor R.",
    detail: "Sample note",
    quote: "Exactly what I was looking for: reliable, comfortable, and ready for the weekend.",
  },
  {
    name: "Casey L.",
    detail: "Sample note",
    quote: "A great bit of gear. The details feel considered, and it works just as promised.",
  },
];

export default function Reviews({ productName, rating }: ReviewsProps) {
  return (
    <section aria-labelledby="reviews-title" className="reviews">
      <div className="reviews-heading">
        <div>
          <p className="eyebrow">Community notes · Sample copy</p>
          <h2 id="reviews-title">Field notes</h2>
        </div>
        <div className="reviews-score">
          <span aria-hidden="true">★★★★★</span>
          <strong>{rating.toFixed(1)}</strong>
          <span>for {productName}</span>
        </div>
      </div>
      <div className="reviews-grid">
        {reviews.map((review) => (
          <article className="review-card" key={review.name}>
            <p className="review-stars" aria-label="5 out of 5 stars">★★★★★</p>
            <p className="review-quote">“{review.quote}”</p>
            <div className="review-author">
              <strong>{review.name}</strong>
              <span>{review.detail}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
