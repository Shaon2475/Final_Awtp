"use client";

import { useState } from "react";

export type ProductPayload = {
  name: string;
  description?: string;
  price: number;
  stock?: number;
  category: string;
  isActive: boolean;
};

type Initial = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
  isActive: boolean;
};

const empty: Initial = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
  isActive: true,
};

export default function ProductForm({
  initial = empty,
  onSubmit,
  error,
  submitLabel = "Save",
}: {
  initial?: Initial;
  onSubmit: (data: ProductPayload) => Promise<void>;
  error?: string;
  submitLabel?: string;
}) {
  const [f, setF] = useState(initial);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const data: ProductPayload = {
      name: f.name,
      price: Number(f.price),
      category: f.category,
      isActive: f.isActive,
    };
    // do not send empty optional fields
    if (f.description.trim()) data.description = f.description;
    if (f.stock !== "") data.stock = Number(f.stock);
    setSaving(true);
    await onSubmit(data);
    setSaving(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "grid", gap: 8, maxWidth: 400 }}
    >
      {error && <p style={{ color: "red" }}>{error}</p>}
      <label>
        Name
        <input
          value={f.name}
          onChange={(e) => setF({ ...f, name: e.target.value })}
        />
      </label>
      <label>
        Description
        <input
          value={f.description}
          onChange={(e) => setF({ ...f, description: e.target.value })}
        />
      </label>
      <label>
        Price
        <input
          type="number"
          step="0.01"
          value={f.price}
          onChange={(e) => setF({ ...f, price: e.target.value })}
        />
      </label>
      <label>
        Stock
        <input
          type="number"
          value={f.stock}
          onChange={(e) => setF({ ...f, stock: e.target.value })}
        />
      </label>
      <label>
        Category
        <input
          value={f.category}
          onChange={(e) => setF({ ...f, category: e.target.value })}
        />
      </label>
      <label>
        <input
          type="checkbox"
          checked={f.isActive}
          onChange={(e) => setF({ ...f, isActive: e.target.checked })}
        />{" "}
        Active
      </label>
      <button type="submit" disabled={saving}>
        {saving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
