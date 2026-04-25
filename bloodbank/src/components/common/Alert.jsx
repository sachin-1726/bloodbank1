export default function Alert({ type = "error", message }) {
  if (!message) return null;
  const styles = {
    error:   "bg-red-50 border-red-300 text-red-700",
    success: "bg-green-50 border-green-300 text-green-700",
    info:    "bg-blue-50 border-blue-300 text-blue-700",
  };
  return (
    <div className={`border rounded px-4 py-3 text-sm ${styles[type]}`}>
      {message}
    </div>
  );
}