"use client";

import { useState } from "react";
import { api, getErrorMessage } from "@/lib/api";

export default function PriceStockForm({
  id,
  price,
  stock,
  onUpdated,
}: {
  id: number;
  price: number | string;
  stock: number;
  onUpdated: () => void;
}) {
  const [p, setP] = useState(String(price));
  const [s, setS] = useState(String(stock));
  const [error, setError] = useState("");

  async function handleUpdate() {
    setError("");
    try {
      await api.patch(`/products/${id}`, { price: Number(p), stock: Number(s) });
      onUpdated(); 
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <div
      style={{ display: "flex", gap: 8, alignItems: "center", margin: "12px 0" }}
    >
      <label>
        Price
        <input
          type="number"
          step="0.01"
          value={p}
          onChange={(e) => setP(e.target.value)}
        />
      </label>
      <label>
        Stock
        <input type="number" value={s} onChange={(e) => setS(e.target.value)} />
      </label>
      <button onClick={handleUpdate}>Update</button>
      {error && <span style={{ color: "red" }}>{error}</span>}
    </div>
  );
}
