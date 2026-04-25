// import { useNavigate } from "react-router-dom";
// import Navbar from "../common/Navbar";

// export default function HomePage() {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col">
//       <Navbar />
//       <div className="bg-red-600 text-white px-10 py-16">
//         <h1 className="text-4xl font-bold leading-tight mb-8">
//           Donate Blood,<br />Save a Life
//         </h1>
//         <div className="flex gap-4">
//           <button onClick={() => navigate("/register")}
//             className="bg-red-800 hover:bg-red-900 text-white font-semibold px-6 py-2.5 rounded">
//             Donate Blood
//           </button>
//           <button onClick={() => navigate("/availability")}
//             className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2.5 rounded">
//             Check Availability
//           </button>
//         </div>
//       </div>
//       <div className="bg-red-700 text-white text-center py-2 text-sm font-medium">
//         Ensuring Blood for Those in Need
//       </div>
//     </div>
//   );
// }



import { useNavigate } from "react-router-dom";
import Navbar from "../common/Navbar";

const flows = [
  {
    icon: "🩸",
    title: "Donate Blood",
    subtitle: "Donor",
    desc: "Register as a donor or access your donor portal to schedule your next blood donation.",
    primaryLabel: "Access Donor Portal",
    primaryRoute: "/donate",
    secondaryLabel: "Register as Donor",
    secondaryRoute: "/register",
    color: "border-red-200 bg-red-50",
    btnColor: "bg-red-600 hover:bg-red-700",
    iconBg: "bg-red-100 text-red-600",
  },
  {
    icon: "🏥",
    title: "Request Blood",
    subtitle: "Receiver / Patient",
    desc: "Submit an urgent blood request for a patient or track an existing request status.",
    primaryLabel: "Request Blood Now",
    primaryRoute: "/request-blood",
    secondaryLabel: "Track My Request",
    secondaryRoute: "/request-blood",
    color: "border-blue-200 bg-blue-50",
    btnColor: "bg-blue-800 hover:bg-blue-900",
    iconBg: "bg-blue-100 text-blue-700",
  },
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />

      {/* Hero */}
      <div className="bg-red-600 text-white px-6 sm:px-12 py-14 flex flex-col sm:flex-row items-center gap-8">
        <div className="flex-1">
          <div className="inline-block bg-red-700 text-red-200 text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-widest uppercase">
            Blood Bank Management
          </div>
          <h1 className="text-4xl sm:text-5xl font-black leading-tight mb-3">
            Donate Blood,<br />
            <span className="text-red-200">Save a Life</span> ❤️
          </h1>
          <p className="text-red-100 text-sm sm:text-base max-w-md mb-8">
            Every drop counts. Connect donors with patients in need. Our platform makes blood donation simple, fast, and life-saving.
          </p>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => navigate("/donate")}
              className="bg-white text-red-600 font-bold px-6 py-2.5 rounded-lg hover:bg-red-50 transition-colors text-sm">
              Donate Blood →
            </button>
            <button onClick={() => navigate("/request-blood")}
              className="bg-red-800 text-white font-bold px-6 py-2.5 rounded-lg hover:bg-red-900 transition-colors text-sm border border-red-500">
              Request Blood →
            </button>
            <button onClick={() => navigate("/availability")}
              className="bg-transparent border border-red-300 text-red-100 font-semibold px-6 py-2.5 rounded-lg hover:bg-red-700 transition-colors text-sm">
              Check Availability
            </button>
          </div>
        </div>
        {/* Stats strip */}
        <div className="flex sm:flex-col gap-4 sm:gap-5 text-center">
          {[["10K+","Donors"],["5K+","Lives Saved"],["50+","Centers"]].map(([val, label]) => (
            <div key={label} className="bg-red-700 rounded-xl px-5 py-3">
              <p className="text-2xl font-black">{val}</p>
              <p className="text-xs text-red-200">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Flow cards */}
      <div className="flex-1 py-10 px-4 sm:px-8">
        <h2 className="text-center text-lg font-bold text-gray-700 mb-2">Choose Your Journey</h2>
        <p className="text-center text-sm text-gray-400 mb-8">What brings you here today?</p>

        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
          {flows.map((f) => (
            <div key={f.title} className={`border-2 rounded-2xl p-6 ${f.color} transition-all hover:shadow-md`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3 ${f.iconBg}`}>
                {f.icon}
              </div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">{f.subtitle}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-600 mb-5 leading-relaxed">{f.desc}</p>
              <div className="space-y-2">
                <button onClick={() => navigate(f.primaryRoute)}
                  className={`w-full ${f.btnColor} text-white font-semibold py-2.5 rounded-lg transition-colors text-sm`}>
                  {f.primaryLabel}
                </button>
                <button onClick={() => navigate(f.secondaryRoute)}
                  className="w-full bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium py-2 rounded-lg transition-colors text-sm">
                  {f.secondaryLabel}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick links */}
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-4">
          {[
            { icon: "🔍", label: "Check Availability", route: "/availability" },
            { icon: "📋", label: "Register as Donor",  route: "/register" },
            { icon: "🔐", label: "Admin Panel",         route: "/admin" },
          ].map((l) => (
            <button key={l.label} onClick={() => navigate(l.route)}
              className="bg-white border border-gray-200 rounded-xl py-4 text-center hover:shadow-sm hover:border-gray-300 transition-all">
              <div className="text-2xl mb-1">{l.icon}</div>
              <div className="text-xs font-medium text-gray-600">{l.label}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-red-700 text-white text-center py-2 text-sm font-medium">
        Ensuring Blood for Those in Need · Open 24/7
      </div>
    </div>
  );
}