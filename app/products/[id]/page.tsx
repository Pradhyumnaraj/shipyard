import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ProductReviews from "./ProductReviews";
import { getProduct, products } from "../../data/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product not found | ShipYard",
      description: "This product is no longer available at ShipYard.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.description,
  };
}

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/">
          <span aria-hidden="true" className="brand-mark">S</span>
          ShipYard
        </Link>
        <Link className="header-back" href="/">← All products</Link>
      </header>
      <Suspense
        fallback={
          <section aria-busy="true" className="detail-loading" role="status">
            Loading product details...
          </section>
        }
      >
        <ProductDetails params={params} />
      </Suspense>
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

async function ProductDetails({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <section className="detail-layout">
        <div aria-hidden="true" className="detail-art">
          {product.badge && <span className="product-badge">{product.badge}</span>}
          <Image
            alt={`${product.name} ${product.category.toLowerCase()} product`}
            className="detail-image"
            height={900}
            priority
            sizes="(max-width: 700px) 100vw, 50vw"
            src={product.image}
            width={900}
          />
          <span className="detail-art-caption">
            SHIPYARD / {product.category.toUpperCase()}
          </span>
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <div className="detail-rating">
            <span aria-hidden="true">★★★★★</span> {product.rating.toFixed(1)} / 5
          </div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-price">${product.price}</div>
          <button className="add-to-bag" type="button">
            Add to bag <span aria-hidden="true">↗</span>
          </button>
          <p className="detail-note">
            Thoughtful gear, ready for the long way around.
          </p>
        </div>
      </section>
      <ProductReviews productName={product.name} rating={product.rating} />
    </>
  );
}
