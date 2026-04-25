import { Link } from "react-router-dom";
import Logo from "./Logo";

const navLinks = [
  { label: "Home",               to: "/" },
  { label: "Donor Registration", to: "/register" },
  { label: "Blood Availability", to: "/availability" },
  { label: "Admin Login",        to: "/admin" },
];

export default function Navbar({ links, extra = null }) {
  console.log(links,"NavBar");
  
  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <Link to="/"><Logo /></Link>
      <div className="flex items-center gap-6">
        {(links ?? navLinks).map((l) => {
          const label = typeof l === "string" ? l : l.label;
          const to    = typeof l === "string" ? "#" : l.to;
          return (
            <Link key={label} to={to}
              className="text-sm text-gray-600 hover:text-red-600 transition-colors">
              {label}
            </Link>
          );
        })}
        {extra}
      </div>
    </nav>
  );
}