"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api, getErrorMessage, unwrap } from "@/lib/api";
import type { Product } from "@/types/product";
import ProductForm, {
  type ProductPayload,
} from "@/custom_components/ProductForm";

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(unwrap<Product>(res.data));
      } catch (err) {
        setError(getErrorMessage(err));
      }
    }
    load();
  }, [id]);

  async function handleUpdate(data: ProductPayload) {
    setError("");
    try {
    
      await api.put(`/products/${id}`, data);
      router.push(`/products/${id}`);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  if (!product) return <p>{error || "Loading..."}</p>;

  return (
    <div>
      <h1>Edit Product</h1>
      <ProductForm
        initial={{
          name: product.name,
          description: product.description ?? "",
          price: String(product.price),
          stock: String(product.stock),
          category: product.category,
          isActive: product.isActive,
        }}
        onSubmit={handleUpdate}
        error={error}
        submitLabel="Update"
      />
    </div>
  );
}
