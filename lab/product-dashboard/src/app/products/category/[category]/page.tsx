"use client";

import { useParams } from "next/navigation";
import ProductList from "@/custom_components/ProductList";

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const name = decodeURIComponent(category);
  return (
    <div>
      <h1>{name}</h1>
      <ProductList url={`/products/category/${encodeURIComponent(name)}`} />
    </div>
  );
}
