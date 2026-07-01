export default function Alert({ type = "error", message }) {
  if (!message) return null;

  const styles =
    type === "error"
      ? "bg-red-50 text-red-700 border-red-200"
      : "bg-green-50 text-green-700 border-green-200";

  return (
    <div className={`border rounded-md px-4 py-2 text-sm mb-4 ${styles}`}>
      {message}
    </div>
  );
}
