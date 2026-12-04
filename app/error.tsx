"use client";

import { useEffect } from "react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="error-page">
      <div className="error-content">
        <p className="eyebrow">Something went off course</p>
        <h1>We couldn&apos;t load the collection.</h1>
        <p>Please try again. Your next good find is still out there.</p>
        {error.digest && <p className="error-reference">Reference: {error.digest}</p>}
        <button className="error-retry" onClick={reset} type="button">
          Try again
        </button>
      </div>
    </main>
  );
}
