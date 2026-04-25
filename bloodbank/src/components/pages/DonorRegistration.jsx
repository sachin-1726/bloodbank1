// import { useState } from "react";
// import Navbar from "../common/Navbar";
// import Field from "../common/Field";
// import { inputClass } from "../../styles/inputStyles";
// import { BLOOD_GROUPS } from "../../constants/bloodGroups";

// export default function DonorRegistration() {
//   const [form, setForm] = useState({
//     name: "", age: "", gender: "Male",
//     bloodGroup: "", phone: "", address: "", lastDonation: "",
//   });
//   const handle = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
//   const reset = () => setForm({ name:"",age:"",gender:"Male",bloodGroup:"",phone:"",address:"",lastDonation:"" });

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col">
//       <Navbar  links={[
//        { label: "Home", to: "/" },
//        { label: "Donor Registration", to: "/register" },
//        { label: "Blood Availability", to: "/availability" }
//   ]} />
//       <div className="bg-blue-800 text-white text-center py-3">
//         <h2 className="text-xl font-semibold">Donor Registration</h2>
//       </div>
//       <div className="flex justify-center py-8 px-4">
//         <div className="bg-white rounded shadow-md w-full max-w-lg p-8 space-y-4 text-left">
//           <Field label="Name:">
//             <input className={inputClass} value={form.name} onChange={handle("name")} />
//           </Field>
//           <div className="flex gap-4 items-end">
//             <div className="flex-1">
//               <Field label="Age:">
//                 <input className={inputClass} type="number" value={form.age} onChange={handle("age")} />
//               </Field>
//             </div>
//             <div className="flex gap-4 pb-2">
//               {["Male", "Female"].map((g) => (
//                 <label key={g} className="flex items-center gap-1 text-sm cursor-pointer">
//                   <input type="radio" name="gender" value={g}
//                     checked={form.gender === g} onChange={handle("gender")}
//                     className="accent-blue-600" />
//                   {g}
//                 </label>
//               ))}
//             </div>
//           </div>
//           <Field label="Blood Group:">
//             <select className={inputClass} value={form.bloodGroup} onChange={handle("bloodGroup")}>
//               <option value="" />
//               {BLOOD_GROUPS.map((g) => <option key={g}>{g}</option>)}
//             </select>
//           </Field>
//           <Field label="Phone Number:">
//             <input className={inputClass} type="tel" value={form.phone} onChange={handle("phone")} />
//           </Field>
//           <Field label="Address:">
//             <input className={inputClass} value={form.address} onChange={handle("address")} />
//           </Field>
//           <Field label="Last Donation Date:">
//             <input className={inputClass} type="date" value={form.lastDonation} onChange={handle("lastDonation")} />
//           </Field>
//           <div className="flex gap-3 pt-2">
//             <button className="flex-1 bg-blue-800 hover:bg-blue-900 text-white font-semibold py-2 rounded">Submit</button>
//             <button onClick={reset} className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded">Reset</button>
//           </div>
//         </div>
//       </div>
//       <div className="mt-auto bg-blue-900 text-white text-center py-2 text-sm">
//         Ensuring Blood for Those in Need
//       </div>
//     </div>
//   );
// }



























import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../common/Navbar";
import Field from "../common/Field";
import Alert from "../common/Alert";
import Spinner from "../common/Spinner";
import { donorService } from "../../api/donorService";
import { inputClass } from "../../styles/inputStyles";
import { BLOOD_GROUPS } from "../../constants/bloodGroups";

export default function DonorRegistration() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", age: "", gender: "Male", bloodGroup: "",
    phone: "", address: "", lastDonationDate: "",
  });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const [success, setSuccess] = useState("");

  const handle = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    setError(""); setSuccess("");
    if (!form.name || !form.phone || !form.bloodGroup || !form.age) {
      setError("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    try {
      await donorService.register({
        ...form,
        age: Number(form.age),
        city: form.address,           // map address → city field
        lastDonationDate: form.lastDonationDate || undefined,
      });
      setSuccess("Registration successful! Thank you for signing up as a donor.");
      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      const msgs = err.response?.data?.errors || [err.response?.data?.message] || ["Registration failed"];
      setError(msgs.join(" • "));
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setForm({ name:"",age:"",gender:"Male",bloodGroup:"",phone:"",address:"",lastDonationDate:"" });
    setError(""); setSuccess("");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />
      <div className="bg-blue-800 text-white text-center py-3">
        <h2 className="text-xl font-semibold">Donor Registration</h2>
      </div>
      <div className="flex justify-center text-left py-8 px-4">
        <div className="bg-white rounded shadow-md w-full max-w-lg p-8 space-y-4">
          <Alert type="error"   message={error} />
          <Alert type="success" message={success} />

          <Field label="Name *">
            <input className={inputClass} value={form.name} onChange={handle("name")} placeholder="Full name" />
          </Field>

          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <Field label="Age *">
                <input className={inputClass} type="number" value={form.age} onChange={handle("age")} placeholder="18–65" />
              </Field>
            </div>
            <div className="flex gap-4 pb-2">
              {["Male","Female"].map((g) => (
                <label key={g} className="flex items-center gap-1 text-sm cursor-pointer">
                  <input type="radio" name="gender" value={g} checked={form.gender === g}
                    onChange={handle("gender")} className="accent-blue-600" />
                  {g}
                </label>
              ))}
            </div>
          </div>

          <Field label="Blood Group *">
            <select className={inputClass} value={form.bloodGroup} onChange={handle("bloodGroup")}>
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map((g) => <option key={g}>{g}</option>)}
            </select>
          </Field>

          <Field label="Phone Number *">
            <input className={inputClass} type="tel" value={form.phone} onChange={handle("phone")} placeholder="10-digit number" />
          </Field>

          <Field label="City *">
            <input className={inputClass} value={form.address} onChange={handle("address")} placeholder="Your city" />
          </Field>

          <Field label="Last Donation Date">
            <input className={inputClass} type="date" value={form.lastDonationDate} onChange={handle("lastDonationDate")} />
          </Field>

          {loading ? <Spinner text="Registering..." /> : (
            <div className="flex gap-3 pt-2">
              <button onClick={handleSubmit}
                className="flex-1 bg-blue-800 hover:bg-blue-900 text-white font-semibold py-2 rounded transition-colors">
                Submit
              </button>
              <button onClick={reset}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded transition-colors">
                Reset
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}