import { products } from "@/data/products";

export default function Home() {
  const active = products.filter((p) => p.isActive).length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  return (
    <div>
      <h1>Product Dashboard</h1>
      <p>Manage your inventory in one place</p>
      <p>Total products: {products.length}</p>
      <p>Active products: {active}</p>
      <p>Total stock: {totalStock}</p>
    </div>
  );
}