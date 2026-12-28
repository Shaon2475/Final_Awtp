export default function RenderInfo({ label }: { label: string }) {
  return (
    <p className="rounded-md bg-gray-100 p-3 text-sm dark:bg-gray-800">
      {label}: <span className="font-semibold">{new Date().toLocaleTimeString()}</span>
    </p>
  );
}
