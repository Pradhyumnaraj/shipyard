"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

type ProductReviewsProps = {
  productName: string;
  rating: number;
};

function ReviewsFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Customer reviews"
      className="reviews-loading"
    >
      Loading customer reviews...
    </section>
  );
}

const Reviews = dynamic(() => import("./Reviews"), {
  loading: ReviewsFallback,
  ssr: false,
});

export default function ProductReviews({
  productName,
  rating,
}: ProductReviewsProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      const timeout = setTimeout(() => setIsNearViewport(true), 0);
      return () => clearTimeout(timeout);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef}>
      {isNearViewport ? (
        <Reviews productName={productName} rating={rating} />
      ) : (
        <ReviewsFallback />
      )}
    </div>
  );
}
