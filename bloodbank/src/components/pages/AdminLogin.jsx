// // import { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import Navbar from "../common/Navbar";
// // import { inputClass } from "../../styles/inputStyles";

// // export default function AdminLogin() {
// //   const navigate = useNavigate();
// //   const [creds, setCreds] = useState({ username: "", password: "" });
// //   const handle = (k) => (e) => setCreds((c) => ({ ...c, [k]: e.target.value }));

// //   return (
// //     <div className="min-h-screen bg-gray-100 flex flex-col">
// //       <Navbar />
// //       <div className="flex justify-center items-center flex-1 py-12 px-4">
// //         <div className="bg-white rounded shadow-md w-full max-w-sm overflow-hidden">
// //           <div className="bg-blue-800 text-white text-center py-5">
// //             <p className="text-xl font-bold">Admin Login</p>
// //           </div>
// //           <div className="p-8 space-y-4">
// //             <input className={inputClass} placeholder="Username"
// //               value={creds.username} onChange={handle("username")} />
// //             <input className={inputClass} placeholder="Password" type="password"
// //               value={creds.password} onChange={handle("password")} />
// //             <button
// //               onClick={() => navigate("/dashboard")}
// //               className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded mt-2">
// //               Login
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


























// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import Navbar from "../common/Navbar";
// import Alert from "../common/Alert";
// import Spinner from "../common/Spinner";
// import { inputClass } from "../../styles/inputStyles";

// export default function AdminLogin() {
//   const navigate = useNavigate();
//   const { login } = useAuth();
//   const [creds, setCreds]   = useState({ email: "", password: "" });
//   const [loading, setLoading] = useState(false);
//   const [error, setError]     = useState("");

//   const handle = (k) => (e) => setCreds((c) => ({ ...c, [k]: e.target.value }));

//   const handleLogin = async () => {
//     setError("");
//     if (!creds.email || !creds.password) {
//       setError("Email and password are required.");
//       return;
//     }
//     setLoading(true);
//     try {
//       await login(creds.email, creds.password);
//       navigate("/dashboard");
//     } catch (err) {
//       setError(err.response?.data?.message || "Invalid credentials. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleKeyDown = (e) => { if (e.key === "Enter") handleLogin(); };

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col">
//       <Navbar />
//       <div className="flex justify-center items-center flex-1 py-12 px-4">
//         <div className="bg-white rounded shadow-md w-full max-w-sm overflow-hidden">
//           <div className="bg-blue-800 text-white text-center py-5">
//             <p className="text-xl font-bold">Admin Login</p>
//             <p className="text-sm text-blue-200 mt-1">Blood Bank Management System</p>
//           </div>
//           <div className="p-8 space-y-4">
//             <Alert type="error" message={error} />
//             <input className={inputClass} placeholder="Email address" type="email"
//               value={creds.email} onChange={handle("email")} onKeyDown={handleKeyDown} />
//             <input className={inputClass} placeholder="Password" type="password"
//               value={creds.password} onChange={handle("password")} onKeyDown={handleKeyDown} />
//             {loading ? <Spinner text="Signing in..." /> : (
//               <button onClick={handleLogin}
//                 className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded transition-colors">
//                 Login
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../common/Navbar";
import Alert from "../common/Alert";
import Spinner from "../common/Spinner";
import { inputClass } from "../../styles/inputStyles";

export default function AdminLogin() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [creds, setCreds]     = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const handle = (k) => (e) => setCreds((c) => ({ ...c, [k]: e.target.value }));

  const handleLogin = async () => {
    setError("");
    if (!creds.email || !creds.password) { setError("Email and password are required."); return; }
    setLoading(true);
    try {
      await login(creds.email, creds.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />
      <div className="flex-1 flex justify-center items-center py-12 px-4">
        <div className="bg-white rounded-xl shadow-md w-full max-w-sm overflow-hidden">
          <div className="bg-blue-800 text-white text-center py-6 px-4">
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                <path d="M12 2C12 2 5 9.5 5 14a7 7 0 0014 0C19 9.5 12 2 12 2z" />
              </svg>
            </div>
            <p className="text-xl font-bold">Admin Login</p>
            <p className="text-blue-200 text-xs mt-1">Blood Bank Management System</p>
          </div>
          <div className="p-8 space-y-4">
            <Alert type="error" message={error} />
            <input className={inputClass} placeholder="Email address" type="email"
              value={creds.email} onChange={handle("email")}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
            <input className={inputClass} placeholder="Password" type="password"
              value={creds.password} onChange={handle("password")}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
            {loading ? <Spinner text="Signing in…" /> : (
              <button onClick={handleLogin}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-lg transition-colors">
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}