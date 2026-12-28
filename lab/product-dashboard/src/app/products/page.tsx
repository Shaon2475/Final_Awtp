"use client";

import { useState } from "react";
import Link from "next/link";
import ProductList from "@/custom_components/ProductList";
import Button from "@/custom_components/Button";

export default function ProductsPage() {
  const [input, setInput] = useState("");
  const [url, setUrl] = useState("/products");

  function handleSearch() {
    const k = input.trim();
    setUrl(k ? `/products/search?keyword=${encodeURIComponent(k)}` : "/products");
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Products</h1>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="search" className="sr-only">Search</label>
        <input
          id="search"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search..."
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand sm:max-w-xs dark:border-gray-600 dark:bg-gray-800"
        />
        <Button onClick={handleSearch}>Search</Button>
        <Link
          href="/products/new"
          className="rounded-md bg-brand px-3 py-2 text-center text-sm font-medium text-white transition hover:bg-brand-dark"
        >
          Add Product
        </Link>
      </div>
      <ProductList key={url} url={url} showCategories />
    </div>
  );
}
