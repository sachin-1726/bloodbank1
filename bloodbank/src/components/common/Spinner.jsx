export default function Spinner({ text = "Loading..." }) {
  return (
    <div className="flex items-center justify-center py-12 gap-3 text-gray-500">
      <div className="w-6 h-6 border-4 border-gray-200 border-t-red-600 rounded-full animate-spin" />
      <span className="text-sm">{text}</span>
    </div>
  );
}