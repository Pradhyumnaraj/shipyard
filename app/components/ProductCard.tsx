import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div className="product-card-art">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <Image
          alt={`${product.name} ${product.category.toLowerCase()} product`}
          className="product-image"
          height={900}
          sizes="(max-width: 700px) 100vw, (max-width: 1200px) 50vw, 25vw"
          src={product.image}
          width={900}
        />
      </div>
      <div className="product-card-content">
        <div className="product-card-meta">
          <span className="category-label">{product.category}</span>
          <span className="product-rating">★ {product.rating.toFixed(1)}</span>
        </div>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <div className="product-card-footer">
          <span className="price">${product.price}</span>
          <span className="view-link">View product <span aria-hidden="true">→</span></span>
        </div>
      </div>
    </Link>
  );
}
