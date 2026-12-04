import Link from "next/link";

export default function Loading() {
  return (
    <main aria-busy="true" className="loading-page">
      <header className="site-header">
        <Link className="brand" href="/">
          <span aria-hidden="true" className="brand-mark">S</span>
          ShipYard
        </Link>
        <span className="header-note">Getting your gear ready...</span>
      </header>
      <section className="catalog loading-catalog">
        <div className="section-heading">
          <div>
            <p className="eyebrow">One moment</p>
            <h1>Loading the collection</h1>
          </div>
        </div>
        <div aria-hidden="true" className="product-grid">
          {Array.from({ length: 4 }, (_, index) => (
            <div className="loading-card" key={index}>
              <div className="loading-art" />
              <div className="loading-lines">
                <span />
                <span />
                <span />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
