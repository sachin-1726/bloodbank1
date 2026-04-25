// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import HomePage from "../components/pages/HomePage";
// import DonorRegistration from "../components/pages/DonorRegistration";
// import BloodAvailability from "../components/pages/BloodAvailability";
// import AdminLogin from "../components/pages/AdminLogin";
// import AdminDashboard from "../components/pages/AdminDashboard";

// export default function AppRoutes() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/"             element={<HomePage />} />
//         <Route path="/register"     element={<DonorRegistration />} />
//         <Route path="/availability" element={<BloodAvailability />} />
//         <Route path="/admin"        element={<AdminLogin />} />
//         <Route path="/dashboard"    element={<AdminDashboard />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }





// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { AuthProvider }      from "../context/AuthContext";
// import ProtectedRoute        from "../components/common/ProtectedRoute";
// import HomePage              from "../components/pages/HomePage";
// import DonorRegistration     from "../components/pages/DonorRegistration";
// import BloodAvailability     from "../components/pages/BloodAvailability";
// import AdminLogin            from "../components/pages/AdminLogin";
// import AdminDashboard        from "../components/pages/AdminDashboard";

// export default function AppRoutes() {
//   return (
//     <BrowserRouter>
//       <AuthProvider>
//         <Routes>
//           <Route path="/"             element={<HomePage />} />
//           <Route path="/register"     element={<DonorRegistration />} />
//           <Route path="/availability" element={<BloodAvailability />} />
//           <Route path="/admin"        element={<AdminLogin />} />
//           <Route path="/dashboard"    element={
//             <ProtectedRoute><AdminDashboard /></ProtectedRoute>
//           } />
//         </Routes>
//       </AuthProvider>
//     </BrowserRouter>
//   );
// }




import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider }      from "../context/AuthContext";
import ProtectedRoute        from "../components/common/ProtectedRoute";
import HomePage              from "../components/pages/HomePage";
import DonorRegistration     from "../components/pages/DonorRegistration";
import DonorPortal           from "../components/pages/DonorPortal";
import BloodAvailability     from "../components/pages/BloodAvailability";
import ReceiverPortal        from "../components/pages/ReceiverPortal";
import AdminLogin            from "../components/pages/AdminLogin";
import AdminDashboard        from "../components/pages/AdminDashboard";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/"              element={<HomePage />} />
          <Route path="/register"      element={<DonorRegistration />} />
          <Route path="/donate"        element={<DonorPortal />} />
          <Route path="/availability"  element={<BloodAvailability />} />
          <Route path="/request-blood" element={<ReceiverPortal />} />
          <Route path="/admin"         element={<AdminLogin />} />

          {/* Protected */}
          <Route path="/dashboard" element={
            <ProtectedRoute><AdminDashboard /></ProtectedRoute>
          } />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}