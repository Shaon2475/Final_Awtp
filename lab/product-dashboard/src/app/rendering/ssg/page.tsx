import { api, getErrorMessage, unwrap } from "@/lib/api";
import RenderInfo from "@/custom_components/RenderInfo";
import Alert from "@/custom_components/Alert";
import type { Product } from "@/types/product";

export const dynamic = "force-static"; 

export default async function SsgPage() {
  let products: Product[] = [];
  let error = "";

  try {
    const res = await api.get("/products");
    products = unwrap<Product[]>(res.data);
  } catch (err) {
    error = getErrorMessage(err);
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">SSG</h1>
      <RenderInfo label="Built at" />
      <Alert message={error} />
      <ul className="list-disc space-y-1 pl-5">
        {products.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </div>
  );
}
