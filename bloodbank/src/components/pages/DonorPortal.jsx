import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../common/Navbar";
import Alert from "../common/Alert";
import Spinner from "../common/Spinner";
import { donationService } from "../../api/donationService";
import { inputClass } from "../../styles/inputStyles";
import { BLOOD_GROUPS } from "../../constants/bloodGroups";

// ── Step indicators ──────────────────────────────────────────────────────────
const steps = ["Identify", "Your Dashboard", "Schedule Donation"];

function StepBar({ current }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {steps.map((label, i) => (
        <div key={i} className="flex items-center">
          <div className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all
              ${i < current  ? "bg-green-600 border-green-600 text-white"
              : i === current ? "bg-red-600 border-red-600 text-white"
              :                 "bg-white border-gray-300 text-gray-400"}`}>
              {i < current ? "✓" : i + 1}
            </div>
            <span className={`text-xs mt-1 whitespace-nowrap ${i === current ? "text-red-600 font-semibold" : "text-gray-400"}`}>
              {label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={`w-16 h-0.5 mb-5 mx-1 ${i < current ? "bg-green-500" : "bg-gray-200"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

// ── Status badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const map = {
    scheduled:  "bg-blue-100 text-blue-700",
    completed:  "bg-green-100 text-green-700",
    cancelled:  "bg-gray-100 text-gray-500",
  };
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${map[status] || "bg-gray-100 text-gray-500"}`}>
      {status}
    </span>
  );
}

// ── STEP 0: Phone Login ──────────────────────────────────────────────────────
function PhoneLogin({ onSuccess }) {
  const [phone, setPhone]     = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const handleLogin = async () => {
    setError("");
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }
    setLoading(true);
    try {
      const res = await donationService.donorLogin(phone);
      onSuccess(res.data.donor, res.data.donations);
    } catch (err) {
      setError(err.response?.data?.message || "Phone number not found. Please register first.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md w-full max-w-md mx-auto p-8">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-800">Donor Access</h3>
        <p className="text-sm text-gray-500 mt-1">Enter your registered phone number to continue</p>
      </div>
      <Alert type="error" message={error} />
      <div className="mt-4 space-y-4">
        <input
          className={inputClass}
          placeholder="10-digit phone number"
          type="tel"
          maxLength={10}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />
        {loading ? <Spinner text="Looking up your profile..." /> : (
          <button onClick={handleLogin}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-lg transition-colors">
            Access My Portal
          </button>
        )}
        <p className="text-center text-xs text-gray-400">
          Not registered?{" "}
          <a href="/register" className="text-red-600 hover:underline font-medium">Register as a donor</a>
        </p>
      </div>
    </div>
  );
}

// ── STEP 1: Donor Dashboard ──────────────────────────────────────────────────
function DonorDashboard({ donor, donations, onSchedule, onCancel, onRefresh }) {
  const navigate = useNavigate();

  const scheduled = donations.find((d) => d.status === "scheduled");
  const completed = donations.filter((d) => d.status === "completed");

  // Compute eligibility
  let eligible = true;
  let nextEligibleDate = null;
  if (donor.lastDonationDate) {
    const daysSince = (Date.now() - new Date(donor.lastDonationDate).getTime()) / (1000 * 60 * 60 * 24);
    if (daysSince < 90) {
      eligible = false;
      nextEligibleDate = new Date(donor.lastDonationDate);
      nextEligibleDate.setDate(nextEligibleDate.getDate() + 90);
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-5">
      {/* Profile card */}
      <div className="bg-white rounded-xl shadow-md p-6 flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
            {donor.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800">{donor.name}</h3>
            <p className="text-sm text-gray-500">{donor.phone} · {donor.city}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded-full">
                {donor.bloodGroup}
              </span>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                donor.availability ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-600"
              }`}>
                {donor.availability ? "✓ Available" : "⏸ On Cooldown"}
              </span>
            </div>
          </div>
        </div>
        <div className="text-right text-sm text-gray-500">
          <p className="font-semibold text-gray-700">{completed.length}</p>
          <p className="text-xs">Donations</p>
        </div>
      </div>

      {/* Eligibility banner */}
      {!eligible && nextEligibleDate && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-start gap-3">
          <span className="text-orange-500 text-lg mt-0.5">⚠️</span>
          <div>
            <p className="font-semibold text-orange-700 text-sm">Cooldown Period Active</p>
            <p className="text-orange-600 text-sm">
              You can donate again from{" "}
              <strong>{nextEligibleDate.toDateString()}</strong>.
              The 90-day gap ensures your health and safety.
            </p>
          </div>
        </div>
      )}

      {/* Active appointment */}
      {scheduled && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-blue-800">Upcoming Appointment</h4>
            <StatusBadge status="scheduled" />
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm text-blue-700">
            <span>📍 {scheduled.donationCenter}</span>
            <span>🏙 {scheduled.city}</span>
            <span>📅 {new Date(scheduled.scheduledDate).toDateString()}</span>
            <span>🩸 {scheduled.units} unit(s) · {scheduled.bloodGroup}</span>
          </div>
          {scheduled.notes && <p className="text-xs text-blue-500 mt-2">Note: {scheduled.notes}</p>}
          <button
            onClick={() => onCancel(scheduled?._id)}
            className="mt-3 text-xs text-red-600 hover:underline font-medium"
          >
            Cancel this appointment
          </button>
        </div>
      )}

      {/* CTA */}
      {!scheduled && (
        <div className="bg-white rounded-xl shadow-md p-6 text-center">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C12 2 5 9.5 5 14a7 7 0 0014 0C19 9.5 12 2 12 2z" />
            </svg>
          </div>
          <h4 className="font-bold text-gray-800 mb-1">Ready to Donate?</h4>
          <p className="text-sm text-gray-500 mb-4">
            {eligible ? "Schedule your next donation appointment below." : "You'll be eligible again soon."}
          </p>
          <button
            onClick={onSchedule}
            disabled={!eligible}
            className="bg-red-600 hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
          >
            Schedule Donation
          </button>
        </div>
      )}

      {/* Donation history */}
      {donations.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-5">
          <h4 className="font-semibold text-gray-800 mb-3">Donation History</h4>
          <div className="space-y-2">
            {donations.map((d) => (
              <div key={d._id} className="flex items-center justify-between py-2.5 border-b border-gray-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-700">{d.donationCenter}</p>
                  <p className="text-xs text-gray-400">{new Date(d.scheduledDate).toDateString()} · {d.city}</p>
                </div>
                <div className="text-right">
                  <StatusBadge status={d.status} />
                  {d.status === "completed" && (
                    <p className="text-xs text-green-600 mt-0.5">{d.units} unit(s)</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── STEP 2: Schedule Form ────────────────────────────────────────────────────
const CENTERS = [
  "AIIMS Blood Bank, Delhi",
  "Safdarjung Hospital Blood Bank",
  "RML Hospital Blood Bank",
  "Rotary Blood Bank, Delhi",
  "Indian Red Cross Society",
  "Tata Memorial Hospital Blood Bank",
  "KEM Hospital Blood Bank, Mumbai",
  "Custom Location",
];

function ScheduleForm({ donor, onSuccess, onBack }) {
  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    donationCenter: "",
    customCenter: "",
    city: donor.city || "",
    scheduledDate: "",
    units: "1",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const handle = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    setError("");
    const center = form.donationCenter === "Custom Location" ? form.customCenter : form.donationCenter;
    if (!center || !form.city || !form.scheduledDate) {
      setError("Please fill in all required fields.");
      return;
    }
    if (form.scheduledDate < today) {
      setError("Please select a future date.");
      return;
    }
    setLoading(true);
    try {
      const res = await donationService.schedule({
        donorId: donor._id,
        donationCenter: center,
        city: form.city,
        scheduledDate: form.scheduledDate,
        units: Number(form.units),
        notes: form.notes || undefined,
      });
      onSuccess(res.data.record);
    } catch (err) {
      setError(err.response?.data?.message || "Scheduling failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md w-full max-w-lg mx-auto p-8">
      <button onClick={onBack} className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-600 mb-6 transition-colors">
        ← Back to dashboard
      </button>
      <h3 className="text-lg font-bold text-gray-800 mb-1">Schedule Donation</h3>
      <p className="text-sm text-gray-500 mb-6">Blood Group: <strong className="text-red-600">{donor.bloodGroup}</strong></p>

      <Alert type="error" message={error} />

      <div className="space-y-4 mt-4">
        <div>
          <label className="block text-sm text-gray-700 mb-1">Donation Center *</label>
          <select className={inputClass} value={form.donationCenter} onChange={handle("donationCenter")}>
            <option value="">Select a center</option>
            {CENTERS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        {form.donationCenter === "Custom Location" && (
          <div>
            <label className="block text-sm text-gray-700 mb-1">Custom Center Name *</label>
            <input className={inputClass} value={form.customCenter} onChange={handle("customCenter")} placeholder="Enter center name" />
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-gray-700 mb-1">City *</label>
            <input className={inputClass} value={form.city} onChange={handle("city")} placeholder="City" />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Units to Donate</label>
            <select className={inputClass} value={form.units} onChange={handle("units")}>
              <option value="1">1 unit</option>
              <option value="2">2 units</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-1">Appointment Date *</label>
          <input className={inputClass} type="date" min={today} value={form.scheduledDate} onChange={handle("scheduledDate")} />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-1">Notes (optional)</label>
          <textarea className={`${inputClass} resize-none`} rows={2} value={form.notes} onChange={handle("notes")} placeholder="Any health conditions or notes..." />
        </div>

        {loading ? <Spinner text="Scheduling appointment..." /> : (
          <button onClick={handleSubmit}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-lg transition-colors">
            Confirm Appointment
          </button>
        )}
      </div>
    </div>
  );
}

// ── Success screen ───────────────────────────────────────────────────────────
function SuccessScreen({ record, onBack }) {
  return (
    <div className="bg-white rounded-xl shadow-md w-full max-w-md mx-auto p-10 text-center">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg className="w-9 h-9 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">Appointment Confirmed!</h3>
      <p className="text-sm text-gray-500 mb-5">Your donation has been scheduled. Thank you for saving lives! 🩸</p>
      <div className="bg-gray-50 rounded-lg p-4 text-left text-sm space-y-2 mb-6">
        <p><span className="text-gray-500">Center:</span> <strong>{record.donationCenter}</strong></p>
        <p><span className="text-gray-500">Date:</span> <strong>{new Date(record.scheduledDate).toDateString()}</strong></p>
        <p><span className="text-gray-500">City:</span> <strong>{record.city}</strong></p>
        <p><span className="text-gray-500">Units:</span> <strong>{record.units}</strong></p>
      </div>
      <button onClick={onBack}
        className="w-full bg-blue-800 hover:bg-blue-900 text-white font-semibold py-2.5 rounded-lg transition-colors">
        Back to My Dashboard
      </button>
    </div>
  );
}

// ── Main DonorPortal page ────────────────────────────────────────────────────
export default function DonorPortal() {
  const [step, setStep]           = useState(0);
  const [donor, setDonor]         = useState(null);
  const [donations, setDonations] = useState([]);
  const [lastRecord, setLastRecord] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleLoginSuccess = (d, hist) => {
    setDonor(d);
    setDonations(hist);
    setStep(1);
  };

  const handleScheduled = (record) => {
    setLastRecord(record);
    setShowSuccess(true);
    setStep(1);
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this appointment?")) return;
    try {
      await donationService.cancel(id);
      const res = await donationService.getDonorHistory(donor?._id);
      setDonations(res.data.records);
    } catch {}
  };

  // const handleBack = async () => {
  //   setShowSuccess(false);
  //   const res = await donationService.getDonorHistory(donor._id);
  //   setDonations(res.data.records);
  //   setStep(1);
  // };


  const handleBack = async () => {
  setShowSuccess(false);

  if (!donor?._id) return; // ✅ FIX

  const res = await donationService.getDonorHistory(donor._id);
  setDonations(res.data.records);
  setStep(1);
};

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />
      <div className="bg-blue-800 text-white text-center py-3">
        <h2 className="text-xl font-semibold tracking-wide">Donor Portal</h2>
        <p className="text-blue-200 text-xs mt-0.5">Donate Blood · Save Lives</p>
      </div>

      <div className="flex-1 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <StepBar current={step} />

          {step === 0 && <PhoneLogin onSuccess={handleLoginSuccess} />}

          {step === 1 && donor && !showSuccess && (
            <DonorDashboard
              donor={donor}
              donations={donations}
              onSchedule={() => setStep(2)}
              onCancel={handleCancel}
              onRefresh={() => {}}
            />
          )}

          {step === 1 && showSuccess && lastRecord && (
            <SuccessScreen record={lastRecord} onBack={handleBack} />
          )}

          {step === 2 && donor && (
            <ScheduleForm
              donor={donor}
              onSuccess={handleScheduled}
              onBack={() => setStep(1)}
            />
          )}
        </div>
      </div>

      <div className="bg-blue-900 text-white text-center py-2 text-sm">
        Ensuring Blood for Those in Need
      </div>
    </div>
  );
}