// export default function DonorsTable({ donors }) {
//   return (
//     <table className="w-full text-sm">
//       <thead>
//         <tr className="bg-blue-800 text-white">
//           <th className="py-2 px-3 text-left font-semibold">Name</th>
//           <th className="py-2 px-3 text-left font-semibold">Blood Group</th>
//           <th className="py-2 px-3 text-left font-semibold">Phone</th>
//           <th className="py-2 px-3 text-right font-semibold">Actions</th>
//         </tr>
//       </thead>
//       <tbody>
//         {donors.map((d, i) => (
//           <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
//             <td className="py-2 px-3 border-b border-gray-100">{d.name}</td>
//             <td className="py-2 px-3 border-b border-gray-100">{d.blood}</td>
//             <td className="py-2 px-3 border-b border-gray-100">{d.phone}</td>
//             <td className="py-2 px-3 border-b border-gray-100 text-right">
//               <button className="text-blue-600 hover:underline mr-2">Edit</button>
//               <span className="text-gray-300">|</span>
//               <button className="text-red-600 hover:underline ml-2">Delete</button>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }














export default function DonorsTable({ donors, onDelete }) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="bg-blue-800 text-white">
          <th className="py-2 px-3 text-left font-semibold">Name</th>
          <th className="py-2 px-3 text-left font-semibold">Blood Group</th>
          <th className="py-2 px-3 text-left font-semibold">Phone</th>
          <th className="py-2 px-3 text-left font-semibold">City</th>
          <th className="py-2 px-3 text-right font-semibold">Actions</th>
        </tr>
      </thead>
      <tbody>
        {donors.map((d, i) => (
          <tr key={d._id} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
            <td className="py-2 px-3 border-b border-gray-100">{d.name}</td>
            <td className="py-2 px-3 border-b border-gray-100 font-semibold">{d.bloodGroup}</td>
            <td className="py-2 px-3 border-b border-gray-100">{d.phone}</td>
            <td className="py-2 px-3 border-b border-gray-100">{d.city}</td>
            <td className="py-2 px-3 border-b border-gray-100 text-right">
              <button onClick={() => onDelete(d._id)}
                className="text-red-600 hover:underline text-xs">Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}