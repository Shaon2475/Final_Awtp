"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api, getErrorMessage } from "@/lib/api";
import ProductForm, { type ProductPayload } from "@/custom_components/ProductForm";

export default function NewProductPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function handleCreate(data: ProductPayload) {
    setError("");
    try {
      await api.post("/products", data);
      router.push("/products");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">New Product</h1>
      <ProductForm onSubmit={handleCreate} error={error} submitLabel="Create" />
    </div>
  );
}
