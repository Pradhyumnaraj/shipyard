import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export const metadata: Metadata = {
  title: "ShipYard | Outdoor & everyday gear",
  description:
    "Shop thoughtfully chosen shoes, audio, wearables, and gadgets for wherever you're headed.",
};

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/">
          <span aria-hidden="true" className="brand-mark">S</span>
          ShipYard
        </Link>
        <span className="header-note">Gear for wherever you&apos;re headed</span>
      </header>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">New season gear</p>
          <h1>Build. Run. Explore.</h1>
          <p className="hero-description">
            Find the gear that keeps up with you, from trail shoes to pocket cameras.
          </p>
          <a className="hero-link" href="#products">Explore the collection <span aria-hidden="true">↓</span></a>
        </div>
        <div aria-hidden="true" className="hero-art">
          <span className="hero-orbit hero-orbit-one" />
          <span className="hero-orbit hero-orbit-two" />
          <Image
            alt=""
            className="hero-product-image"
            height={900}
            priority
            sizes="(max-width: 700px) 200px, 30vw"
            src={products[0].image}
            width={900}
          />
          <span className="hero-sparkle">✳</span>
        </div>
      </section>
      <section aria-label="Catalog summary" className="catalog-stats">
        <div><strong>{products.length}</strong><span>Products</span></div>
        <div><strong>{new Set(products.map((product) => product.category)).size}</strong><span>Categories</span></div>
        <div><strong>4.5<span className="stat-star">★</span></strong><span>Avg. rating</span></div>
      </section>
      <section className="catalog" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Made for your next</p>
            <h2>All products</h2>
          </div>
          <span className="item-count">{products.length} items</span>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <footer className="site-footer">
        <Link className="brand" href="/">
          <span aria-hidden="true" className="brand-mark">S</span>
          ShipYard
        </Link>
        <span>Good gear. Great journeys.</span>
      </footer>
    </main>
  );
}
