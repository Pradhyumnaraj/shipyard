import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <Link className="brand" href="/">
        <span aria-hidden="true" className="brand-mark">S</span>
        ShipYard
      </Link>
      <div className="not-found-content">
        <p className="eyebrow">404 / Off the map</p>
        <h1>This gear has sailed away.</h1>
        <p>We couldn&apos;t find that product. There are plenty more where that came from.</p>
        <Link className="not-found-link" href="/">Back to all products <span aria-hidden="true">→</span></Link>
      </div>
    </main>
  );
}
