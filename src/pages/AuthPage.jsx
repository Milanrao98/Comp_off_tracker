// src/pages/AuthPage.jsx
import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Input, Btn, Spinner } from "../components/UI";

export default function AuthPage() {
  const { login, signup } = useAuth();
  const [mode,    setMode]    = useState("login"); // "login" | "signup"
  const [form,    setForm]    = useState({ name: "", email: "", password: "", empId: "", dept: "" });
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const DEPTS = ["Engineering","Design","Sales","HR","Finance","Marketing","Operations","Product"];

  const handle = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      if (mode === "login") {
        await login(form.email, form.password);
      } else {
        if (!form.name || !form.empId || !form.dept) throw new Error("Please fill all fields.");
        await signup(form.email, form.password, `${form.name} (${form.empId})`);
      }
    } catch (err) {
      setError(err.message.replace("Firebase: ", "").replace(/\(auth\/.*\)\.?/, "").trim());
    }
    setLoading(false);
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, var(--navy) 0%, #0d3b6e 50%, #0f4c75 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20,
    }}>
      {/* Background pattern */}
      <div style={{ position: "fixed", inset: 0, opacity: .04, backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "32px 32px", pointerEvents: "none" }} />

      <div style={{ width: "100%", maxWidth: 420, animation: "fadeUp .4s ease" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 56, height: 56, background: "var(--teal)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 14px" }}>📋</div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: "#fff", letterSpacing: "-.5px" }}>CompOff Tracker</h1>
          <p style={{ fontSize: 13, color: "#7ea8cc", marginTop: 4 }}>Holiday Compensation Management · {new Date().getFullYear()}</p>
        </div>

        {/* Card */}
        <div style={{ background: "#fff", borderRadius: 20, padding: 32, boxShadow: "0 20px 60px rgba(0,0,0,.3)" }}>
          {/* Tabs */}
          <div style={{ display: "flex", background: "var(--bg)", borderRadius: 10, padding: 4, marginBottom: 26 }}>
            {["login","signup"].map(m => (
              <button key={m} onClick={() => { setMode(m); setError(""); }}
                style={{
                  flex: 1, padding: "8px 0", borderRadius: 8, border: "none",
                  fontFamily: "inherit", fontSize: 13, fontWeight: 700, cursor: "pointer",
                  background: mode === m ? "var(--surface)" : "transparent",
                  color: mode === m ? "var(--teal)" : "var(--slate)",
                  boxShadow: mode === m ? "0 1px 6px rgba(0,0,0,.1)" : "none",
                  transition: "all .2s",
                }}>
                {m === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          <form onSubmit={submit}>
            {mode === "signup" && (
              <>
                <Input label="Full Name *" placeholder="e.g. Aditya Sharma" value={form.name} onChange={handle("name")} required />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <Input label="Employee ID *" placeholder="EMP001" value={form.empId} onChange={handle("empId")} required />
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "var(--slate)", textTransform: "uppercase", letterSpacing: ".5px", marginBottom: 6 }}>Department *</label>
                    <select value={form.dept} onChange={handle("dept")} required style={{ width: "100%", padding: "10px 13px", border: "1.5px solid var(--border)", borderRadius: "var(--radius-sm)", fontFamily: "inherit", fontSize: 13, background: "var(--bg)", outline: "none" }}>
                      <option value="">Select…</option>
                      {DEPTS.map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                </div>
              </>
            )}
            <Input label="Email *" type="email" placeholder="you@company.com" value={form.email} onChange={handle("email")} required />
            <Input label="Password *" type="password" placeholder={mode === "signup" ? "Min. 6 characters" : "••••••••"} value={form.password} onChange={handle("password")} required />

            {error && (
              <div style={{ background: "var(--rose-lt)", color: "var(--rose)", padding: "10px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, marginBottom: 14 }}>
                ⚠️ {error}
              </div>
            )}

            <Btn type="submit" variant="navy" disabled={loading} style={{ width: "100%", justifyContent: "center", padding: "12px", fontSize: 14 }}>
              {loading ? <Spinner /> : (mode === "login" ? "Sign In →" : "Create Account →")}
            </Btn>
          </form>

          <p style={{ fontSize: 11, color: "var(--slate)", textAlign: "center", marginTop: 18, lineHeight: 1.7 }}>
            {mode === "login"
              ? <>Don't have an account? <button onClick={() => setMode("signup")} style={{ background: "none", border: "none", color: "var(--teal)", fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: 11 }}>Sign up</button></>
              : <>Already have an account? <button onClick={() => setMode("login")} style={{ background: "none", border: "none", color: "var(--teal)", fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: 11 }}>Sign in</button></>
            }
          </p>
        </div>
      </div>
    </div>
  );
}
