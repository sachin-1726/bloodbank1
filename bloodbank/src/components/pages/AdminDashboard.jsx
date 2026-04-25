// import Navbar from "../common/Navbar";
// import StatCard from "../dashboard/StatCard";
// import DonorsTable from "../dashboard/DonorsTable";
// import BloodStockTable from "../dashboard/BloodStockTable";

// const donors = [
//   { name: "Rahul", blood: "A+", phone: "9876543210" },
//   { name: "Neha",  blood: "O-", phone: "8765432109" },
// ];

// const stock = [
//   { group: "A+", units: 12, status: "Pending" },
//   { group: "B-", units: 3,  status: "Pending" },
//   { group: "B-", units: 5,  status: "Approved" },
// ];

// export default function AdminDashboard() {
//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col">
//       <Navbar links={["Manage", "Request", "Blood Units", "View Request"]} />
//       <div className="max-w-5xl mx-auto w-full px-4 py-8 space-y-6">
//         <div className="flex gap-4 flex-wrap">
//           <StatCard label="Total Donors"      value="120" color="bg-red-600" />
//           <StatCard label="Total Blood Units" value="250" color="bg-red-600" />
//           <StatCard label="Pending Requests"  value="5"   color="bg-blue-800" />
//         </div>
//         <div className="bg-white rounded shadow-md p-5">
//           <h3 className="text-base font-semibold text-gray-800 mb-3">Manage Donors</h3>
//           <DonorsTable donors={donors} />
//         </div>
//         <div className="bg-white rounded shadow-md p-5">
//           <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded mb-4">
//             Manage Blood Stock
//           </button>
//           <BloodStockTable stock={stock} />
//         </div>
//       </div>
//     </div>
//   );
// }























// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import { adminService } from "../../api/adminService";
// import { requestService } from "../../api/requestService";
// import { donorService } from "../../api/donorService";
// import { bloodService } from "../../api/bloodService";
// import Navbar from "../common/Navbar";
// import StatCard from "../dashboard/StatCard";
// import DonorsTable from "../dashboard/DonorsTable";
// import BloodStockTable from "../dashboard/BloodStockTable";
// import Spinner from "../common/Spinner";
// import Alert from "../common/Alert";

// export default function AdminDashboard() {
//   const { admin, logout } = useAuth();
//   const navigate = useNavigate();

//   const [data, setData]     = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError]   = useState("");

//   useEffect(() => {
//     const fetchDashboard = async () => {
//       try {
//         const res = await adminService.getDashboard();
//         setData(res.data);
//       } catch (err) {
//         setError(err.response?.data?.message || "Failed to load dashboard");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchDashboard();
//   }, []);

//   const handleLogout = () => { logout(); navigate("/admin"); };

//   const handleDeleteDonor = async (id) => {
//     if (!window.confirm("Delete this donor?")) return;
//     try {
//       await donorService.delete(id);
//       const res = await adminService.getDashboard();
//       setData(res.data);
//     } catch (err) {
//       setError(err.response?.data?.message || "Delete failed");
//     }
//   };

//   const handleUpdateStatus = async (id, status) => {
//     try {
//       await requestService.updateStatus(id, status);
//       const res = await adminService.getDashboard();
//       setData(res.data);
//     } catch (err) {
//       setError(err.response?.data?.message || "Status update failed");
//     }
//   };

//   const handleUpdateStock = async (group, units) => {
//     try {
//       await bloodService.updateStock(group, units);
//       const res = await adminService.getDashboard();
//       setData(res.data);
//     } catch (err) {
//       setError(err.response?.data?.message || "Stock update failed");
//     }
//   };

//   if (loading) return (
//     <div className="min-h-screen bg-gray-100 flex flex-col">
//       <Navbar />
//       <Spinner text="Loading dashboard..." />
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col">
//       <Navbar extra={
//         <div className="flex items-center gap-4">
//           <span className="text-sm text-gray-600">👤 {admin?.name}</span>
//           <button onClick={handleLogout}
//             className="text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded transition-colors">
//             Logout
//           </button>
//         </div>
//       } />

//       <div className="max-w-5xl mx-auto w-full px-4 py-8 space-y-6">
//         <Alert type="error" message={error} />

//         {/* Stats row */}
//         <div className="flex gap-4 flex-wrap">
//           <StatCard label="Total Donors"      value={data?.stats.totalDonors      ?? 0} color="bg-red-600" />
//           <StatCard label="Total Blood Units" value={data?.stats.totalRequests    ?? 0} color="bg-red-600" />
//           <StatCard label="Pending Requests"  value={data?.stats.pendingRequests  ?? 0} color="bg-blue-800" />
//           <StatCard label="Fulfilled"         value={data?.stats.fulfilledRequests ?? 0} color="bg-green-700" />
//         </div>

//         {/* Manage Donors */}
//         <div className="bg-white rounded shadow-md p-5">
//           <h3 className="text-base font-semibold text-gray-800 mb-3">Manage Donors</h3>
//           {data?.recentDonors?.length === 0
//             ? <p className="text-gray-400 text-sm">No donors yet.</p>
//             : <DonorsTable donors={data?.recentDonors ?? []} onDelete={handleDeleteDonor} />
//           }
//         </div>

//         {/* Blood Requests */}
//         <div className="bg-white rounded shadow-md p-5">
//           <h3 className="text-base font-semibold text-gray-800 mb-3">Recent Blood Requests</h3>
//           {data?.recentRequests?.length === 0
//             ? <p className="text-gray-400 text-sm">No requests yet.</p>
//             : (
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="bg-blue-800 text-white">
//                     <th className="py-2 px-3 text-left font-semibold">Patient</th>
//                     <th className="py-2 px-3 text-left font-semibold">Blood</th>
//                     <th className="py-2 px-3 text-left font-semibold">Urgency</th>
//                     <th className="py-2 px-3 text-left font-semibold">Status</th>
//                     <th className="py-2 px-3 text-right font-semibold">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {data.recentRequests.map((r, i) => (
//                     <tr key={r._id} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
//                       <td className="py-2 px-3 border-b border-gray-100">{r.patientName}</td>
//                       <td className="py-2 px-3 border-b border-gray-100 font-semibold">{r.bloodGroup}</td>
//                       <td className="py-2 px-3 border-b border-gray-100">
//                         <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
//                           r.urgency === "critical" ? "bg-red-100 text-red-700" :
//                           r.urgency === "high"     ? "bg-orange-100 text-orange-700" :
//                           "bg-gray-100 text-gray-600"
//                         }`}>{r.urgency}</span>
//                       </td>
//                       <td className={`py-2 px-3 border-b border-gray-100 font-medium text-sm ${
//                         r.status === "fulfilled" ? "text-green-600" :
//                         r.status === "approved"  ? "text-blue-600" :
//                         r.status === "rejected"  ? "text-red-500" : "text-orange-500"
//                       }`}>{r.status}</td>
//                       <td className="py-2 px-3 border-b border-gray-100 text-right space-x-2">
//                         {r.status === "pending" && (
//                           <>
//                             <button onClick={() => handleUpdateStatus(r._id, "approved")}
//                               className="text-blue-600 hover:underline text-xs">Approve</button>
//                             <span className="text-gray-300">|</span>
//                             <button onClick={() => handleUpdateStatus(r._id, "rejected")}
//                               className="text-red-600 hover:underline text-xs">Reject</button>
//                           </>
//                         )}
//                         {r.status === "approved" && (
//                           <button onClick={() => handleUpdateStatus(r._id, "fulfilled")}
//                             className="text-green-600 hover:underline text-xs">Mark Fulfilled</button>
//                         )}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )
//           }
//         </div>

//         {/* Blood Stock */}
//         <div className="bg-white rounded shadow-md p-5">
//           <h3 className="text-base font-semibold text-gray-800 mb-3">Blood Stock Management</h3>
//           <BloodStockTable stock={data?.bloodStock ?? []} onUpdateStock={handleUpdateStock} />
//         </div>
//       </div>
//     </div>
//   );
// }







import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { adminService } from "../../api/adminService";
import { receiverService } from "../../api/receiverService";
import { donationService } from "../../api/donationService";
import { bloodService } from "../../api/bloodService";
import { donorService } from "../../api/donorService";
import Navbar from "../common/Navbar";
import StatCard from "../dashboard/StatCard";
import BloodStockTable from "../dashboard/BloodStockTable";
import Spinner from "../common/Spinner";
import Alert from "../common/Alert";

// ── Urgency badge ────────────────────────────────────────────────────────────
function UrgencyBadge({ urgency }) {
  const map = {
    critical: "bg-red-100 text-red-700",
    high:     "bg-orange-100 text-orange-700",
    medium:   "bg-blue-100 text-blue-700",
    low:      "bg-gray-100 text-gray-600",
  };
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${map[urgency] || "bg-gray-100"}`}>
      {urgency}
    </span>
  );
}

// ── Status badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const map = {
    pending:   "text-orange-500",
    approved:  "text-blue-600",
    fulfilled: "text-green-600",
    rejected:  "text-red-500",
    scheduled: "text-blue-600",
    completed: "text-green-600",
    cancelled: "text-gray-400",
  };
  return <span className={`text-xs font-semibold capitalize ${map[status] || "text-gray-500"}`}>{status}</span>;
}

// ── Section wrapper ───────────────────────────────────────────────────────────
function Section({ title, children, action }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 bg-gray-50">
        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">{title}</h3>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

// ── Main dashboard ────────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const { admin, logout } = useAuth();
  const navigate          = useNavigate();

  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  const fetchAll = async () => {
    try {
      const res = await adminService.getDashboard();
      setData(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleLogout = () => { logout(); navigate("/admin"); };

  // ── Receiver actions ───────────────────────────────────────────────────────
  const handleReceiverStatus = async (id, status) => {
    try {
      await receiverService.updateStatus(id, status);
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    }
  };

  // ── Donation actions ───────────────────────────────────────────────────────
  const handleCompleteDonation = async (id) => {
    try {
      await donationService.complete(id);
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    }
  };

  // ── Donor actions ──────────────────────────────────────────────────────────
  const handleDeleteDonor = async (id) => {
    if (!window.confirm("Delete this donor?")) return;
    try {
      await donorService.delete(id);
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || "Delete failed");
    }
  };

  // ── Stock actions ──────────────────────────────────────────────────────────
  const handleUpdateStock = async (group, units) => {
    try {
      await bloodService.updateStock(group, units);
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || "Stock update failed");
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />
      <Spinner text="Loading dashboard..." />
    </div>
  );

  const stats = data?.stats || {};

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar extra={
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600 hidden sm:block">👤 {admin?.name}</span>
          <button onClick={handleLogout}
            className="text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg transition-colors">
            Logout
          </button>
        </div>
      } />

      <div className="max-w-6xl mx-auto w-full px-4 py-8 space-y-6">
        <Alert type="error" message={error} />

        {/* ── Stats row ──────────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard label="Total Donors"      value={stats.totalDonors      ?? 0} color="bg-red-600" />
          <StatCard label="Available Donors"  value={stats.availableDonors  ?? 0} color="bg-green-700" />
          <StatCard label="Blood Requests"    value={stats.totalRequests     ?? 0} color="bg-blue-800" />
          <StatCard label="Pending Requests"  value={stats.pendingRequests   ?? 0} color="bg-orange-500" />
        </div>

        {/* ── Receiver requests (pending) ─────────────────────────────────── */}
        <Section
          title="🩸 Pending Blood Requests"
          action={<span className="text-xs text-gray-400">{data?.pendingReceivers?.length ?? 0} pending</span>}
        >
          {!data?.pendingReceivers?.length ? (
            <p className="text-gray-400 text-sm text-center py-4">No pending receiver requests</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-blue-800 text-white">
                    <th className="py-2 px-3 text-left font-semibold">Patient</th>
                    <th className="py-2 px-3 text-left font-semibold">Blood</th>
                    <th className="py-2 px-3 text-left font-semibold">Hospital</th>
                    <th className="py-2 px-3 text-left font-semibold">Urgency</th>
                    <th className="py-2 px-3 text-left font-semibold">Contact</th>
                    <th className="py-2 px-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.pendingReceivers.map((r, i) => (
                    <tr key={r._id} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="py-2 px-3 border-b border-gray-100">
                        <p className="font-medium">{r.patientName}</p>
                        <p className="text-xs text-gray-400">{r.unitsNeeded} unit(s) · {r.city}</p>
                      </td>
                      <td className="py-2 px-3 border-b border-gray-100">
                        <span className="font-bold text-red-600">{r.bloodGroup}</span>
                      </td>
                      <td className="py-2 px-3 border-b border-gray-100 text-xs text-gray-600">{r.hospital}</td>
                      <td className="py-2 px-3 border-b border-gray-100">
                        <UrgencyBadge urgency={r.urgency} />
                      </td>
                      <td className="py-2 px-3 border-b border-gray-100 text-xs">{r.contactNumber}</td>
                      <td className="py-2 px-3 border-b border-gray-100 text-right space-x-1.5">
                        <button onClick={() => handleReceiverStatus(r._id, "approved")}
                          className="text-blue-600 hover:underline text-xs font-medium">Approve</button>
                        <span className="text-gray-300">|</span>
                        <button onClick={() => handleReceiverStatus(r._id, "fulfilled")}
                          className="text-green-600 hover:underline text-xs font-medium">Fulfill</button>
                        <span className="text-gray-300">|</span>
                        <button onClick={() => handleReceiverStatus(r._id, "rejected")}
                          className="text-red-500 hover:underline text-xs font-medium">Reject</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Section>

        {/* ── Pending donation appointments ───────────────────────────────── */}
        <Section
          title="📅 Scheduled Donations"
          action={<span className="text-xs text-gray-400">{data?.pendingDonations?.length ?? 0} scheduled</span>}
        >
          {!data?.pendingDonations?.length ? (
            <p className="text-gray-400 text-sm text-center py-4">No scheduled donations</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-blue-800 text-white">
                    <th className="py-2 px-3 text-left font-semibold">Donor</th>
                    <th className="py-2 px-3 text-left font-semibold">Blood</th>
                    <th className="py-2 px-3 text-left font-semibold">Center</th>
                    <th className="py-2 px-3 text-left font-semibold">Date</th>
                    <th className="py-2 px-3 text-left font-semibold">Status</th>
                    <th className="py-2 px-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.pendingDonations.map((d, i) => (
                    <tr key={d._id} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="py-2 px-3 border-b border-gray-100">
                        <p className="font-medium">{d.donor?.name}</p>
                        <p className="text-xs text-gray-400">{d.donor?.phone}</p>
                      </td>
                      <td className="py-2 px-3 border-b border-gray-100 font-bold text-red-600">{d.bloodGroup}</td>
                      <td className="py-2 px-3 border-b border-gray-100 text-xs text-gray-600">{d.donationCenter}</td>
                      <td className="py-2 px-3 border-b border-gray-100 text-xs">
                        {new Date(d.scheduledDate).toDateString()}
                      </td>
                      <td className="py-2 px-3 border-b border-gray-100">
                        <StatusBadge status={d.status} />
                      </td>
                      <td className="py-2 px-3 border-b border-gray-100 text-right">
                        <button onClick={() => handleCompleteDonation(d._id)}
                          className="text-green-600 hover:underline text-xs font-medium">
                          Mark Complete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Section>

        {/* ── Donor list ──────────────────────────────────────────────────── */}
        <Section title="👥 Recent Donors">
          {!data?.recentDonors?.length ? (
            <p className="text-gray-400 text-sm text-center py-4">No donors yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-blue-800 text-white">
                    <th className="py-2 px-3 text-left font-semibold">Name</th>
                    <th className="py-2 px-3 text-left font-semibold">Blood</th>
                    <th className="py-2 px-3 text-left font-semibold">Phone</th>
                    <th className="py-2 px-3 text-left font-semibold">City</th>
                    <th className="py-2 px-3 text-left font-semibold">Available</th>
                    <th className="py-2 px-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentDonors.map((d, i) => (
                    <tr key={d._id} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="py-2 px-3 border-b border-gray-100 font-medium">{d.name}</td>
                      <td className="py-2 px-3 border-b border-gray-100 font-bold text-red-600">{d.bloodGroup}</td>
                      <td className="py-2 px-3 border-b border-gray-100">{d.phone}</td>
                      <td className="py-2 px-3 border-b border-gray-100 text-gray-600">{d.city}</td>
                      <td className="py-2 px-3 border-b border-gray-100">
                        <span className={`text-xs font-semibold ${d.availability ? "text-green-600" : "text-orange-500"}`}>
                          {d.availability ? "✓ Yes" : "⏸ Cooldown"}
                        </span>
                      </td>
                      <td className="py-2 px-3 border-b border-gray-100 text-right">
                        <button onClick={() => handleDeleteDonor(d._id)}
                          className="text-red-500 hover:underline text-xs">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Section>

        {/* ── Blood Stock ─────────────────────────────────────────────────── */}
        <Section title="🏥 Blood Stock Management">
          <BloodStockTable stock={data?.bloodStock ?? []} onUpdateStock={handleUpdateStock} />
        </Section>
      </div>
    </div>
  );
}