"use client";

import { useState } from "react";
import Link from "next/link";
import ProductList from "@/custom_components/ProductList";

export default function ProductsPage() {
  const [input, setInput] = useState("");
  const [url, setUrl] = useState("/products");

  function handleSearch() {
    const k = input.trim();
    setUrl(
      k ? `/products/search?keyword=${encodeURIComponent(k)}` : "/products",
    );
  }

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search..."
        />
        <button onClick={handleSearch}>Search</button>
        <Link href="/products/new">Add Product</Link>
      </div>
      <ProductList key={url} url={url} showCategories />
    </div>
  );
}
