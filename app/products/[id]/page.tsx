import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/">
          <span aria-hidden="true" className="brand-mark">S</span>
          ShipYard
        </Link>
        <Link className="header-back" href="/">← All products</Link>
      </header>
      <section className="detail-layout">
        <div aria-hidden="true" className="detail-art">
          {product.badge && <span className="product-badge">{product.badge}</span>}
          <span className="detail-icon">{product.icon}</span>
          <span className="detail-art-caption">SHIPYARD / {product.category.toUpperCase()}</span>
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <div className="detail-rating"><span aria-hidden="true">★★★★★</span> {product.rating.toFixed(1)} / 5</div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-price">${product.price}</div>
          <button className="add-to-bag" type="button">Add to bag <span aria-hidden="true">↗</span></button>
          <p className="detail-note">Thoughtful gear, ready for the long way around.</p>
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
