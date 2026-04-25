// export default function BloodStockTable({ stock }) {
//   const statusColor = (s) =>
//     s === "Approved" ? "text-green-600" : "text-orange-500";

//   return (
//     <table className="w-full text-sm">
//       <thead>
//         <tr className="bg-blue-800 text-white">
//           <th className="py-2 px-3 text-left font-semibold">Blood Group</th>
//           <th className="py-2 px-3 text-left font-semibold">Units Available</th>
//           <th className="py-2 px-3 text-left font-semibold">Status</th>
//           <th className="py-2 px-3 text-right font-semibold">Actions</th>
//         </tr>
//       </thead>
//       <tbody>
//         {stock.map((s, i) => (
//           <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
//             <td className="py-2 px-3 border-b border-gray-100">{s.group}</td>
//             <td className="py-2 px-3 border-b border-gray-100">{s.units}</td>
//             <td className={`py-2 px-3 border-b border-gray-100 font-medium ${statusColor(s.status)}`}>
//               {s.status}
//             </td>
//             <td className="py-2 px-3 border-b border-gray-100 text-right">
//               <button className="text-blue-600 hover:underline mr-2">Approve</button>
//               <span className="text-gray-300">|</span>
//               <button className="text-red-600 hover:underline ml-2">Reject</button>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }


























import { useState } from "react";

export default function BloodStockTable({ stock, onUpdateStock }) {
  const [editing, setEditing] = useState(null);   // { group, units }
  const [saving,  setSaving]  = useState(false);

  const startEdit = (row) => setEditing({ group: row.bloodGroup, units: row.units });

  const saveEdit = async () => {
    setSaving(true);
    await onUpdateStock(editing.group, Number(editing.units));
    setEditing(null);
    setSaving(false);
  };

  const statusColor = (s) => s === "Approved" ? "text-green-600" : "text-orange-500";

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="bg-blue-800 text-white">
          <th className="py-2 px-3 text-left font-semibold">Blood Group</th>
          <th className="py-2 px-3 text-left font-semibold">Units Available</th>
          <th className="py-2 px-3 text-right font-semibold">Actions</th>
        </tr>
      </thead>
      <tbody>
        {stock.map((s, i) => (
          <tr key={s.bloodGroup} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
            <td className="py-2 px-3 border-b border-gray-100 font-semibold">{s.bloodGroup}</td>
            <td className="py-2 px-3 border-b border-gray-100">
              {editing?.group === s.bloodGroup ? (
                <input
                  type="number" min={0}
                  value={editing.units}
                  onChange={(e) => setEditing((ed) => ({ ...ed, units: e.target.value }))}
                  className="border border-gray-300 rounded px-2 py-0.5 w-24 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                />
              ) : s.units}
            </td>
            <td className="py-2 px-3 border-b border-gray-100 text-right space-x-2">
              {editing?.group === s.bloodGroup ? (
                <>
                  <button onClick={saveEdit} disabled={saving}
                    className="text-green-600 hover:underline text-xs disabled:opacity-50">
                    {saving ? "Saving..." : "Save"}
                  </button>
                  <span className="text-gray-300">|</span>
                  <button onClick={() => setEditing(null)} className="text-gray-500 hover:underline text-xs">Cancel</button>
                </>
              ) : (
                <button onClick={() => startEdit(s)} className="text-blue-600 hover:underline text-xs">Edit</button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}