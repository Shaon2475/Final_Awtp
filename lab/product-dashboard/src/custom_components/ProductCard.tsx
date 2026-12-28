import Link from "next/link";
import type { Product } from "@/types/product";
import Button from "./Button";

type Props = {
  product: Product;
  onToggle?: (id: number) => void;
  onDelete?: (id: number) => void;
};

export default function ProductCard({ product, onToggle, onDelete }: Props) {
  return (
    <div
      className={`flex flex-col gap-2 rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-800 ${
        product.isActive ? "" : "opacity-60"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-lg font-semibold text-brand dark:text-blue-400">
          {product.name}
        </h2>
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
            product.isActive
              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
              : "bg-gray-200 text-gray-700 dark:bg-gray-600 dark:text-gray-200"
          }`}
        >
          {product.isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        {product.category}
      </p>
      <p className="text-sm">{product.description ?? "No description"}</p>

      <div className="flex items-center gap-2">
        <span className="font-semibold">${Number(product.price)}</span>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          Stock: {product.stock}
        </span>
        {product.stock < 10 && (
          <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700 dark:bg-red-900 dark:text-red-200">
            Low stock
          </span>
        )}
      </div>

      <Link
        href={`/products/${product.id}`}
        className="text-sm font-medium text-brand hover:text-brand-dark hover:underline dark:text-blue-400"
      >
        View details
      </Link>

      <div className="mt-auto flex flex-wrap gap-2 pt-2">
        {onToggle && (
          <Button variant="secondary" onClick={() => onToggle(product.id)}>
            Toggle Active
          </Button>
        )}
        {onDelete && (
          <Button variant="danger" onClick={() => onDelete(product.id)}>
            Delete
          </Button>
        )}
      </div>
    </div>
  );
}
