// src/pages/SubmitPage.jsx
import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { submitRequest } from "../lib/firestoreService";
import { Card, CardHead, CardBody, Input, Select, Textarea, Btn, Spinner, StatCard } from "../components/UI";
import { PageHeader } from "../components/UI";

const HOLIDAYS = [
  "Republic Day","Holi","Good Friday","Ram Navami","Dr. Ambedkar Jayanti",
  "Labour Day","Eid ul-Fitr","Eid ul-Adha","Independence Day","Janmashtami",
  "Ganesh Chaturthi","Gandhi Jayanti","Dussehra","Diwali","Christmas","Other",
];
const DEPTS = ["Engineering","Design","Sales","HR","Finance","Marketing","Operations","Product"];

export default function SubmitPage({ requests, onToast }) {
  const { user } = useAuth();

  // Pre-fill from auth display name convention "Name (EMPID)"
  const match = user?.displayName?.match(/^(.+?)\s*\((\w+)\)$/);
  const defaultName  = match?.[1] || user?.displayName || "";
  const defaultEmpId = match?.[2] || "";

  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    empId: defaultEmpId, empName: defaultName, dept: "", holidayDate: today,
    holidayName: "", customHoliday: "", hoursWorked: "8", submittedRemarks: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors,  setErrors]  = useState({});

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.empId.trim())    e.empId = "Required";
    if (!form.empName.trim())  e.empName = "Required";
    if (!form.dept)            e.dept = "Required";
    if (!form.holidayDate)     e.holidayDate = "Required";
    const hn = form.holidayName === "Other" ? form.customHoliday : form.holidayName;
    if (!hn.trim())            e.holidayName = "Required";
    return e;
  };

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      const holidayName = form.holidayName === "Other" ? form.customHoliday : form.holidayName;
      await submitRequest({
        empId: form.empId.trim().toUpperCase(),
        empName: form.empName.trim(),
        dept: form.dept,
        holidayDate: form.holidayDate,
        holidayName,
        hoursWorked: parseInt(form.hoursWorked) || 8,
        submittedRemarks: form.submittedRemarks.trim(),
        submittedByUid: user?.uid || "",
      });
      onToast("✅ Request submitted! Awaiting manager approval.", "success");
      setForm(f => ({ ...f, holidayDate: today, holidayName: "", customHoliday: "", hoursWorked: "8", submittedRemarks: "" }));
    } catch (err) {
      onToast("❌ Failed to submit: " + err.message, "error");
    }
    setLoading(false);
  }

  const total    = requests.length;
  const pending  = requests.filter(r => r.status === "Pending").length;
  const approved = requests.filter(r => r.status === "Approved" || r.status === "Availed").length;

  return (
    <div className="fade-up">
      <PageHeader title="Submit CompOff Request" subtitle="Worked on a public holiday? Log it here — your manager will review it." />

      <div style={{ display: "grid", gridTemplateColumns: "420px 1fr", gap: 22, alignItems: "start" }}>
        {/* ── Form ── */}
        <Card>
          <CardHead><span style={{ fontSize: 14, fontWeight: 800 }}>➕ New Request</span></CardHead>
          <CardBody>
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <Input label="Employee ID *" placeholder="EMP001" value={form.empId} onChange={set("empId")} error={errors.empId} />
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "var(--slate)", textTransform: "uppercase", letterSpacing: ".5px", marginBottom: 6 }}>Department *</label>
                  <select value={form.dept} onChange={set("dept")} style={{ width: "100%", padding: "10px 13px", border: `1.5px solid ${errors.dept ? "var(--rose)" : "var(--border)"}`, borderRadius: "var(--radius-sm)", fontFamily: "inherit", fontSize: 13, background: "var(--bg)", outline: "none" }}>
                    <option value="">Select…</option>
                    {DEPTS.map(d => <option key={d}>{d}</option>)}
                  </select>
                  {errors.dept && <div style={{ fontSize: 11, color: "var(--rose)", marginTop: 4 }}>{errors.dept}</div>}
                </div>
              </div>

              <Input label="Full Name *" placeholder="e.g. Aditya Sharma" value={form.empName} onChange={set("empName")} error={errors.empName} />

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <Input label="Holiday Date *" type="date" max={today} value={form.holidayDate} onChange={set("holidayDate")} error={errors.holidayDate} />
                <Input label="Hours Worked" type="number" min="1" max="12" value={form.hoursWorked} onChange={set("hoursWorked")} />
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "var(--slate)", textTransform: "uppercase", letterSpacing: ".5px", marginBottom: 6 }}>Holiday Name *</label>
                <select value={form.holidayName} onChange={set("holidayName")} style={{ width: "100%", padding: "10px 13px", border: `1.5px solid ${errors.holidayName ? "var(--rose)" : "var(--border)"}`, borderRadius: "var(--radius-sm)", fontFamily: "inherit", fontSize: 13, background: "var(--bg)", outline: "none" }}>
                  <option value="">Select holiday…</option>
                  {HOLIDAYS.map(h => <option key={h}>{h}</option>)}
                </select>
                {errors.holidayName && <div style={{ fontSize: 11, color: "var(--rose)", marginTop: 4 }}>{errors.holidayName}</div>}
              </div>

              {form.holidayName === "Other" && (
                <Input label="Custom Holiday Name *" placeholder="Enter holiday name" value={form.customHoliday} onChange={set("customHoliday")} />
              )}

              <Textarea label="Reason / Remarks" placeholder="Brief description of work done on the holiday…" value={form.submittedRemarks} onChange={set("submittedRemarks")} />

              <Btn type="submit" variant="primary" disabled={loading} style={{ width: "100%", justifyContent: "center", padding: "12px", fontSize: 14 }}>
                {loading ? <Spinner color="var(--teal)" /> : "Submit CompOff Request →"}
              </Btn>
            </form>
          </CardBody>
        </Card>

        {/* ── Right panel ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            <StatCard icon="📋" value={total}    label="Total Requests" accentColor="var(--blue)"  lightColor="var(--blue-lt)" />
            <StatCard icon="⏳" value={pending}  label="Pending"        accentColor="var(--amber)" lightColor="var(--amber-lt)" />
            <StatCard icon="✅" value={approved} label="Approved"       accentColor="var(--green)" lightColor="var(--green-lt)" />
          </div>

          {/* How it works */}
          <Card>
            <CardHead><span style={{ fontSize: 14, fontWeight: 800 }}>ℹ️ How It Works</span></CardHead>
            <CardBody style={{ paddingTop: 16 }}>
              {[
                ["1", "Submit your comp-off request with the holiday date & details."],
                ["2", "Your manager reviews and approves or rejects the request."],
                ["3", "On approval, 1 comp-off is added to your balance."],
                ["4", "When you take the day off, the manager marks it as Availed."],
              ].map(([n, text]) => (
                <div key={n} style={{ display: "flex", gap: 12, marginBottom: 14 }}>
                  <div style={{ width: 26, height: 26, borderRadius: "50%", background: "var(--teal-lt)", color: "var(--teal)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, flexShrink: 0 }}>{n}</div>
                  <p style={{ fontSize: 13, color: "var(--slate)", lineHeight: 1.7, paddingTop: 3 }}>{text}</p>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
