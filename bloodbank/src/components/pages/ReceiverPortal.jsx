import { useState } from "react";
import Navbar from "../common/Navbar";
import Alert from "../common/Alert";
import Spinner from "../common/Spinner";
import Field from "../common/Field";
import { receiverService } from "../../api/receiverService";
import { inputClass } from "../../styles/inputStyles";
import { BLOOD_GROUPS } from "../../constants/bloodGroups";

// ── Tab switcher ─────────────────────────────────────────────────────────────
function TabBar({ active, onChange }) {
  const tabs = [
    { key: "request", label: "🩸 Request Blood", desc: "Submit a new request" },
    { key: "track",   label: "🔍 Track Request", desc: "Check your request status" },
  ];
  return (
    <div className="flex rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm mb-6">
      {tabs.map((t) => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          className={`flex-1 py-3 px-4 text-sm font-semibold transition-all ${
            active === t.key
              ? "bg-red-600 text-white"
              : "text-gray-500 hover:bg-gray-50"
          }`}
        >
          <div>{t.label}</div>
          <div className={`text-xs font-normal mt-0.5 ${active === t.key ? "text-red-100" : "text-gray-400"}`}>
            {t.desc}
          </div>
        </button>
      ))}
    </div>
  );
}

// ── Urgency selector ─────────────────────────────────────────────────────────
const urgencies = [
  { value: "low",      label: "Low",      color: "border-gray-300 text-gray-600",   active: "border-gray-500 bg-gray-50" },
  { value: "medium",   label: "Medium",   color: "border-blue-300 text-blue-600",   active: "border-blue-600 bg-blue-50" },
  { value: "high",     label: "High",     color: "border-orange-300 text-orange-600", active: "border-orange-500 bg-orange-50" },
  { value: "critical", label: "Critical", color: "border-red-300 text-red-600",     active: "border-red-600 bg-red-50" },
];

function UrgencySelector({ value, onChange }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {urgencies.map((u) => (
        <button
          key={u.value}
          type="button"
          onClick={() => onChange(u.value)}
          className={`border-2 rounded-lg py-2 text-xs font-semibold transition-all ${
            value === u.value ? u.active + " " + u.color.split(" ")[1] : "border-gray-200 text-gray-400 hover:border-gray-300"
          }`}
        >
          {u.label}
        </button>
      ))}
    </div>
  );
}

// ── Status badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const map = {
    pending:   "bg-orange-100 text-orange-700 border-orange-200",
    approved:  "bg-blue-100 text-blue-700 border-blue-200",
    fulfilled: "bg-green-100 text-green-700 border-green-200",
    rejected:  "bg-red-100 text-red-600 border-red-200",
    cancelled: "bg-gray-100 text-gray-500 border-gray-200",
  };
  const icons = { pending: "⏳", approved: "✅", fulfilled: "🎉", rejected: "❌", cancelled: "🚫" };
  return (
    <span className={`inline-flex items-center gap-1 border text-sm font-semibold px-3 py-1 rounded-full capitalize ${map[status] || "bg-gray-100 text-gray-500"}`}>
      {icons[status]} {status}
    </span>
  );
}

// ── REQUEST FORM ─────────────────────────────────────────────────────────────
function RequestForm({ onSuccess }) {
  const [form, setForm] = useState({
    patientName: "", age: "", gender: "Male", bloodGroup: "",
    unitsNeeded: "1", hospital: "", city: "",
    contactNumber: "", attendantName: "", attendantPhone: "",
    urgency: "medium", reason: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const handle = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    setError("");
    const required = ["patientName","age","gender","bloodGroup","unitsNeeded","hospital","city","contactNumber"];
    const missing  = required.filter((k) => !form[k]);
    if (missing.length) { setError("Please fill in all required fields."); return; }
    if (!/^[6-9]\d{9}$/.test(form.contactNumber)) {
      setError("Enter a valid 10-digit contact number."); return;
    }
    setLoading(true);
    try {
      console.log("Submitting request with data:", form);
      const res = await receiverService.submitRequest({
        ...form,
        age: Number(form.age),
        unitsNeeded: Number(form.unitsNeeded),
        attendantPhone: form.attendantPhone || undefined,
        attendantName:  form.attendantName  || undefined,
        reason:         form.reason         || undefined,
      });
      onSuccess(res.data.receiver, res.data.advisory);
    } catch (err) {
      const msgs = err.response?.data?.errors || [err.response?.data?.message] || ["Submission failed"];
      setError(msgs.join(" • "));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-8 space-y-5">
      <div>
        <h3 className="font-bold text-gray-800 text-lg mb-0.5">Patient Information</h3>
        <p className="text-xs text-gray-400">Fill in the details of the patient who needs blood</p>
      </div>

      <Alert type="error" message={error} />

      {/* Patient details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Patient Name *">
          <input className={inputClass} value={form.patientName} onChange={handle("patientName")} placeholder="Full name" />
        </Field>
        <Field label="Age *">
          <input className={inputClass} type="number" value={form.age} onChange={handle("age")} placeholder="Age" min={0} max={120} />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Gender *">
          <div className="flex gap-3 pt-1">
            {["Male","Female","Other"].map((g) => (
              <label key={g} className="flex items-center gap-1.5 text-sm cursor-pointer">
                <input type="radio" name="rcv-gender" value={g}
                  checked={form.gender === g} onChange={handle("gender")} className="accent-red-600" />
                {g}
              </label>
            ))}
          </div>
        </Field>
        <Field label="Blood Group Required *">
          <select className={inputClass} value={form.bloodGroup} onChange={handle("bloodGroup")}>
            <option value="">Select</option>
            {BLOOD_GROUPS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Units Needed *">
          <select className={inputClass} value={form.unitsNeeded} onChange={handle("unitsNeeded")}>
            {[1,2,3,4,5,6,7,8,9,10].map((n) => <option key={n}>{n}</option>)}
          </select>
        </Field>
        <Field label="Contact Number *">
          <input className={inputClass} type="tel" maxLength={10} value={form.contactNumber} onChange={handle("contactNumber")} placeholder="10-digit number" />
        </Field>
      </div>

      {/* Hospital details */}
      <div className="border-t border-gray-100 pt-4">
        <h4 className="text-sm font-semibold text-gray-600 mb-3">Hospital Details</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Hospital Name *">
            <input className={inputClass} value={form.hospital} onChange={handle("hospital")} placeholder="Hospital name" />
          </Field>
          <Field label="City *">
            <input className={inputClass} value={form.city} onChange={handle("city")} placeholder="City" />
          </Field>
        </div>
      </div>

      {/* Attendant details */}
      <div className="border-t border-gray-100 pt-4">
        <h4 className="text-sm font-semibold text-gray-600 mb-3">Attendant Information (Optional)</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Attendant Name">
            <input className={inputClass} value={form.attendantName} onChange={handle("attendantName")} placeholder="Name" />
          </Field>
          <Field label="Attendant Phone">
            <input className={inputClass} type="tel" maxLength={10} value={form.attendantPhone} onChange={handle("attendantPhone")} placeholder="Phone" />
          </Field>
        </div>
      </div>

      {/* Urgency + Reason */}
      <div className="border-t border-gray-100 pt-4 space-y-4">
        <Field label="Urgency Level *">
          <UrgencySelector value={form.urgency} onChange={(v) => setForm((f) => ({ ...f, urgency: v }))} />
        </Field>
        <Field label="Reason / Medical Condition (Optional)">
          <textarea className={`${inputClass} resize-none`} rows={2}
            value={form.reason} onChange={handle("reason")}
            placeholder="e.g. Surgery, accident, cancer treatment..." />
        </Field>
      </div>

      {loading ? <Spinner text="Submitting request..." /> : (
        <button onClick={handleSubmit}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors text-sm tracking-wide">
          Submit Blood Request
        </button>
      )}
    </div>
  );
}

// ── REQUEST SUCCESS ──────────────────────────────────────────────────────────
function RequestSuccess({ receiver, advisory, onNewRequest }) {
  const [copied, setCopied] = useState(false);

  const copyId = () => {
    navigator.clipboard.writeText(receiver.requestId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-8 text-center">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg className="w-9 h-9 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-1">Request Submitted!</h3>
      <p className="text-sm text-gray-500 mb-5">Our team will contact you shortly at <strong>{receiver.contactNumber}</strong></p>

      {/* Request ID — save this! */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
        <p className="text-xs text-red-500 font-medium mb-1">Your Request ID — Save this!</p>
        <div className="flex items-center justify-center gap-2">
          <span className="text-xl font-bold text-red-700 font-mono tracking-widest">{receiver.requestId}</span>
          <button onClick={copyId} className="text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 transition-colors">
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        <p className="text-xs text-red-400 mt-1">Use this ID to track your request status</p>
      </div>

      {advisory && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 text-left text-xs text-orange-700 mb-4">
          ⚠️ {advisory}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2 text-left text-sm bg-gray-50 rounded-lg p-4 mb-5">
        <span className="text-gray-500">Patient:</span>    <span className="font-medium">{receiver.patientName}</span>
        <span className="text-gray-500">Blood Group:</span> <span className="font-bold text-red-600">{receiver.bloodGroup}</span>
        <span className="text-gray-500">Units:</span>      <span className="font-medium">{receiver.unitsNeeded}</span>
        <span className="text-gray-500">Hospital:</span>   <span className="font-medium">{receiver.hospital}</span>
        <span className="text-gray-500">Status:</span>     <StatusBadge status={receiver.status} />
      </div>

      <button onClick={onNewRequest}
        className="w-full border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white font-semibold py-2.5 rounded-lg transition-colors">
        Submit Another Request
      </button>
    </div>
  );
}

// ── TRACK REQUEST ────────────────────────────────────────────────────────────
function TrackRequest() {
  const [mode, setMode]         = useState("id"); // "id" | "phone"
  const [value, setValue]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const [requests, setRequests] = useState(null);

  const handleTrack = async () => {
    setError(""); setRequests(null);
    if (!value.trim()) { setError("Please enter a value to search."); return; }
    setLoading(true);
    try {
      const params = mode === "id" ? { requestId: value.trim() } : { phone: value.trim() };
      const res = await receiverService.track(params);
      setRequests(res.data.requests);
    } catch (err) {
      setError(err.response?.data?.message || "No request found with these details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="font-bold text-gray-800 mb-4">Track Your Request</h3>

        {/* Mode toggle */}
        <div className="flex rounded-lg overflow-hidden border border-gray-200 mb-4">
          <button
            onClick={() => { setMode("id"); setValue(""); setRequests(null); setError(""); }}
            className={`flex-1 py-2 text-sm font-medium transition-all ${mode === "id" ? "bg-blue-800 text-white" : "text-gray-500 hover:bg-gray-50"}`}
          >
            By Request ID
          </button>
          <button
            onClick={() => { setMode("phone"); setValue(""); setRequests(null); setError(""); }}
            className={`flex-1 py-2 text-sm font-medium transition-all ${mode === "phone" ? "bg-blue-800 text-white" : "text-gray-500 hover:bg-gray-50"}`}
          >
            By Phone Number
          </button>
        </div>

        <Alert type="error" message={error} />

        <div className="flex gap-2 mt-3">
          <input
            className={`${inputClass} flex-1`}
            placeholder={mode === "id" ? "e.g. BBR-M7X3Y-K9Z2" : "10-digit phone number"}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleTrack()}
          />
          <button onClick={handleTrack}
            className="bg-blue-800 hover:bg-blue-900 text-white font-semibold px-5 py-2 rounded-lg transition-colors text-sm">
            Search
          </button>
        </div>
      </div>

      {loading && <Spinner text="Searching..." />}

      {requests && requests.map((r) => (
        <div key={r._id} className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="font-bold text-gray-800 text-lg">{r.patientName}</p>
              <p className="text-xs text-gray-400 font-mono mt-0.5">{r.requestId}</p>
            </div>
            <StatusBadge status={r.status} />
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm mb-4">
            <div><span className="text-gray-500">Blood Group: </span><strong className="text-red-600">{r.bloodGroup}</strong></div>
            <div><span className="text-gray-500">Units: </span><strong>{r.unitsNeeded}</strong></div>
            <div><span className="text-gray-500">Hospital: </span><strong>{r.hospital}</strong></div>
            <div><span className="text-gray-500">City: </span><strong>{r.city}</strong></div>
            <div><span className="text-gray-500">Urgency: </span>
              <span className={`font-semibold capitalize ${
                r.urgency === "critical" ? "text-red-600" :
                r.urgency === "high"     ? "text-orange-600" : "text-gray-700"
              }`}>{r.urgency}</span>
            </div>
            <div><span className="text-gray-500">Submitted: </span><strong>{new Date(r.createdAt).toDateString()}</strong></div>
          </div>

          {/* Status timeline */}
          <div className="border-t border-gray-100 pt-4">
            <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide">Request Progress</p>
            <div className="flex items-center gap-0">
              {["pending","approved","fulfilled"].map((s, i) => {
                const statusOrder = ["pending","approved","fulfilled","rejected","cancelled"];
                const currentIdx  = statusOrder.indexOf(r.status);
                const stepIdx     = ["pending","approved","fulfilled"].indexOf(s);
                const isRejected  = r.status === "rejected";
                const done = isRejected ? false : currentIdx >= statusOrder.indexOf(s);
                const active = r.status === s;
                return (
                  <div key={s} className="flex items-center flex-1">
                    <div className="flex flex-col items-center flex-1">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all
                        ${done || active ? "bg-green-600 border-green-600 text-white"
                        : isRejected && stepIdx > 0 ? "bg-red-100 border-red-300 text-red-400"
                        : "bg-white border-gray-200 text-gray-300"}`}>
                        {done ? "✓" : i + 1}
                      </div>
                      <span className={`text-xs mt-1 capitalize ${active || done ? "text-green-700 font-semibold" : "text-gray-400"}`}>{s}</span>
                    </div>
                    {i < 2 && <div className={`w-full h-0.5 mb-4 ${done && !isRejected ? "bg-green-500" : "bg-gray-200"}`} />}
                  </div>
                );
              })}
            </div>
            {r.status === "rejected" && (
              <div className="mt-2 bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-700">
                ❌ Request was rejected.{r.adminNotes ? ` Reason: ${r.adminNotes}` : " Please contact us for more information."}
              </div>
            )}
            {r.status === "fulfilled" && (
              <div className="mt-2 bg-green-50 border border-green-200 rounded-lg p-3 text-xs text-green-700">
                🎉 Your blood request has been fulfilled on {r.fulfilledAt ? new Date(r.fulfilledAt).toDateString() : "—"}.
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function ReceiverPortal() {
  const [tab, setTab]             = useState("request");
  const [submitted, setSubmitted] = useState(false);
  const [receiver, setReceiver]   = useState(null);
  const [advisory, setAdvisory]   = useState(null);

  const handleSuccess = (r, adv) => {
    setReceiver(r);
    setAdvisory(adv);
    setSubmitted(true);
  };

  const handleNewRequest = () => {
    setSubmitted(false);
    setReceiver(null);
    setAdvisory(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />
      <div className="bg-red-600 text-white text-center py-3">
        <h2 className="text-xl font-semibold tracking-wide">Need Blood?</h2>
        <p className="text-red-100 text-xs mt-0.5">Submit a request or track your existing request</p>
      </div>

      <div className="flex-1 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <TabBar active={tab} onChange={(t) => { setTab(t); setSubmitted(false); }} />

          {tab === "request" && !submitted && <RequestForm onSuccess={handleSuccess} />}
          {tab === "request" &&  submitted && receiver && (
            <RequestSuccess receiver={receiver} advisory={advisory} onNewRequest={handleNewRequest} />
          )}
          {tab === "track" && <TrackRequest />}
        </div>
      </div>

      <div className="bg-red-700 text-white text-center py-2 text-sm">
        Ensuring Blood for Those in Need
      </div>
    </div>
  );
}