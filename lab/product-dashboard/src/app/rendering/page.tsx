import Link from "next/link";

const pages = [
  { href: "/rendering/csr", title: "CSR", text: "Client-Side Rendering" },
  { href: "/rendering/ssr", title: "SSR", text: "Server-Side Rendering" },
  { href: "/rendering/ssg", title: "SSG", text: "Static Site Generation" },
];

export default function RenderingPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Rendering</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {pages.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className="rounded-lg border border-gray-200 p-4 shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
          >
            <h2 className="text-lg font-semibold text-brand dark:text-blue-400">{p.title}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300">{p.text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
