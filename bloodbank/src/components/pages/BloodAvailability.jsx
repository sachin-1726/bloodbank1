// // import { useState } from "react";
// // import Navbar from "../common/Navbar";
// // import { inputClass } from "../../styles/inputStyles";
// // import { BLOOD_GROUPS } from "../../constants/bloodGroups";

// // const defaultData = [
// //   { group: "A+", units: 12 }, { group: "O-", units: 8 },
// //   { group: "B+", units: 15 }, { group: "AB+", units: 6 },
// //   { group: "A-", units: 4  }, { group: "O+", units: 20 },
// // ];

// // export default function BloodAvailability() {
// //   const [filter, setFilter] = useState("");
// //   const rows = filter ? defaultData.filter((d) => d.group === filter) : defaultData;

// //   return (
// //     <div className="min-h-screen bg-gray-100 flex flex-col">
// //       <Navbar
      
// //       //  links={["Home", "Donor Registration", "Blood Availability", "Request Blood"]}
// //        links={[
// //        { label: "Home", to: "/" },
// //        { label: "Donor Registration", to: "/register" },
// //        { label: "Blood Availability", to: "/availability" }
// //   ]}
// //         />
// //       <div className="flex justify-center py-8 px-4">
// //         <div className="bg-white rounded shadow-md w-full max-w-2xl p-8">
// //           <h2 className="text-2xl font-semibold text-blue-800 text-center mb-6">Blood Availability</h2>
// //           <div className="flex items-center gap-3 mb-6">
// //             <label className="text-sm text-gray-700 whitespace-nowrap">Filter by Blood Group:</label>
// //             <select className={`${inputClass} flex-1`} value={filter} onChange={(e) => setFilter(e.target.value)}>
// //               <option value="">All</option>
// //               {BLOOD_GROUPS.map((g) => <option key={g}>{g}</option>)}
// //             </select>
// //           </div>
// //           <table className="w-full text-sm">
// //             <thead>
// //               <tr className="bg-blue-800 text-white">
// //                 <th className="py-2.5 px-4 text-left font-semibold">Blood Group</th>
// //                 <th className="py-2.5 px-4 text-right font-semibold">Units Available</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {rows.map((row, i) => (
// //                 <tr key={row.group} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
// //                   <td className="py-2.5 px-4 border-b border-gray-100">{row.group}</td>
// //                   <td className="py-2.5 px-4 border-b border-gray-100 text-right">{row.units}</td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }













// import { useState } from "react";
// import Navbar from "../common/Navbar";
// import Spinner from "../common/Spinner";
// import Alert from "../common/Alert";
// import { useBloodAvailability } from "../../hooks/useBloodAvailability";
// import { inputClass } from "../../styles/inputStyles";
// import { BLOOD_GROUPS } from "../../constants/bloodGroups";

// export default function BloodAvailability() {
//   const [filter, setFilter] = useState("");
//   const { stock, loading, error } = useBloodAvailability(filter);

//   const badgeColor = (units) => {
//     if (units === 0)   return "text-red-600 font-bold";
//     if (units <= 5)    return "text-orange-500 font-semibold";
//     return "text-green-600 font-semibold";
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col">
//       <Navbar />
//       <div className="flex justify-center py-8 px-4">
//         <div className="bg-white rounded shadow-md w-full max-w-2xl p-8">
//           <h2 className="text-2xl font-semibold text-blue-800 text-center mb-6">Blood Availability</h2>

//           <div className="flex items-center gap-3 mb-6">
//             <label className="text-sm text-gray-700 whitespace-nowrap">Filter by Blood Group:</label>
//             <select className={`${inputClass} flex-1`} value={filter} onChange={(e) => setFilter(e.target.value)}>
//               <option value="">All Groups</option>
//               {BLOOD_GROUPS.map((g) => <option key={g}>{g}</option>)}
//             </select>
//           </div>

//           <Alert type="error" message={error} />

//           {loading ? <Spinner text="Fetching availability..." /> : (
//             <table className="w-full text-sm">
//               <thead>
//                 <tr className="bg-blue-800 text-white">
//                   <th className="py-2.5 px-4 text-left font-semibold">Blood Group</th>
//                   <th className="py-2.5 px-4 text-right font-semibold">Units Available</th>
//                   <th className="py-2.5 px-4 text-right font-semibold">Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {stock.length === 0 ? (
//                   <tr><td colSpan={3} className="text-center py-8 text-gray-400">No data found</td></tr>
//                 ) : stock.map((row, i) => (
//                   <tr key={row.bloodGroup} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
//                     <td className="py-2.5 px-4 border-b border-gray-100 font-semibold">{row.bloodGroup}</td>
//                     <td className={`py-2.5 px-4 border-b border-gray-100 text-right ${badgeColor(row.units)}`}>
//                       {row.units}
//                     </td>
//                     <td className="py-2.5 px-4 border-b border-gray-100 text-right text-xs">
//                       {row.units === 0 ? "❌ Out of stock" : row.units <= 5 ? "⚠️ Low" : "✅ Available"}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }




import { useState } from "react";
import Navbar from "../common/Navbar";
import Spinner from "../common/Spinner";
import Alert from "../common/Alert";
import { useBloodAvailability } from "../../hooks/useBloodAvailability";
import { inputClass } from "../../styles/inputStyles";
import { BLOOD_GROUPS } from "../../constants/bloodGroups";

export default function BloodAvailability() {
  const [filter, setFilter] = useState("");
  const { stock, loading, error } = useBloodAvailability(filter);

  const stockStatus = (units) => {
    if (units === 0) return { label: "Out of Stock", cls: "text-red-600 font-bold", badge: "bg-red-100 text-red-600" };
    if (units <= 5)  return { label: "⚠️ Low",       cls: "text-orange-500 font-semibold", badge: "bg-orange-100 text-orange-600" };
    return             { label: "✅ Available",     cls: "text-green-600 font-semibold", badge: "bg-green-100 text-green-700" };
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />
      <div className="flex justify-center py-8 px-4">
        <div className="bg-white rounded-xl shadow-md w-full max-w-2xl p-8">
          <h2 className="text-2xl font-bold text-blue-800 text-center mb-2">Blood Availability</h2>
          <p className="text-center text-sm text-gray-400 mb-6">Real-time blood stock across all groups</p>

          <div className="flex items-center gap-3 mb-6">
            <label className="text-sm text-gray-700 whitespace-nowrap font-medium">Filter by Group:</label>
            <select className={`${inputClass} flex-1`} value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="">All Blood Groups</option>
              {BLOOD_GROUPS.map((g) => <option key={g}>{g}</option>)}
            </select>
          </div>

          <Alert type="error" message={error} />

          {loading ? <Spinner text="Fetching availability…" /> : (
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-blue-800 text-white">
                  <th className="py-3 px-4 text-left font-semibold">Blood Group</th>
                  <th className="py-3 px-4 text-center font-semibold">Units Available</th>
                  <th className="py-3 px-4 text-right font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {stock.length === 0 ? (
                  <tr><td colSpan={3} className="text-center py-10 text-gray-400">No data found</td></tr>
                ) : stock.map((row, i) => {
                  const st = stockStatus(row.units);
                  return (
                    <tr key={row.bloodGroup} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="py-3 px-4 border-b border-gray-100 font-bold text-lg text-gray-800">{row.bloodGroup}</td>
                      <td className={`py-3 px-4 border-b border-gray-100 text-center text-lg ${st.cls}`}>{row.units}</td>
                      <td className="py-3 px-4 border-b border-gray-100 text-right">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${st.badge}`}>{st.label}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}