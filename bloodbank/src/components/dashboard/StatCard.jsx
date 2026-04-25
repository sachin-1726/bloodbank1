export default function StatCard({ label, value, color }) {
  return (
    <div className={`${color} text-white rounded px-6 py-4 text-center flex-1`}>
      <p className="text-sm font-medium opacity-90">{label}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
    </div>
  );
}