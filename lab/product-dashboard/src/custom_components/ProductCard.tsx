import Link from "next/link";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type Props = {
  product: Product;
  onToggle?: (id: number) => void;
  onDelete?: (id: number) => void;
};

export default function ProductCard({ product, onToggle, onDelete }: Props) {
  return (
    <div className={styles.card}>
      <h2>{product.name}</h2>
      <p>Category: {product.category}</p>
      <p>Price: ${Number(product.price)}</p>
      <p>Stock: {product.stock}</p>
      <p>{product.description ?? "No description"}</p>
      <p>{product.isActive ? "Active" : "Inactive"}</p>
      <Link href={`/products/${product.id}`}>View details</Link>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        {onToggle && (
          <button onClick={() => onToggle(product.id)}>Toggle Active</button>
        )}
        {onDelete && (
          <button onClick={() => onDelete(product.id)}>Delete</button>
        )}
      </div>
    </div>
  );
}
