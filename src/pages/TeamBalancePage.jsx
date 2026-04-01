// src/pages/TeamBalancePage.jsx
import React from "react";
import { Card, CardHead, CardBody, PageHeader } from "../components/UI";

function computeSummary(requests) {
  const map = {};
  requests.forEach(r => {
    if (!map[r.empId]) map[r.empId] = { empId: r.empId, empName: r.empName, dept: r.dept, earned: 0, availed: 0 };
    if (r.status === "Approved" || r.status === "Availed") map[r.empId].earned++;
    if (r.status === "Availed") map[r.empId].availed++;
  });
  return Object.values(map).sort((a, b) => (b.earned - b.availed) - (a.earned - a.availed));
}

export function TeamBalancePage({ requests }) {
  const summary = computeSummary(requests);

  return (
    <div className="fade-up">
      <PageHeader title="Team Balance" subtitle={`Comp-off earned & availed per employee · ${new Date().getFullYear()}`} />

      {summary.length === 0 ? (
        <Card><div style={{ textAlign: "center", padding: "52px", color: "var(--slate)" }}>No data yet.</div></Card>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 14 }}>
          {summary.map(e => {
            const bal = e.earned - e.availed;
            const balColor = bal > 0 ? "var(--teal)" : bal === 0 ? "var(--amber)" : "var(--rose)";
            const balBg    = bal > 0 ? "var(--teal-lt)" : bal === 0 ? "var(--amber-lt)" : "var(--rose-lt)";
            return (
              <div key={e.empId} style={{
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: 14, padding: "16px 18px",
                display: "flex", alignItems: "center", gap: 14,
                transition: "all .2s", cursor: "default",
                boxShadow: "var(--shadow)",
              }}
                onMouseEnter={e2 => { e2.currentTarget.style.borderColor = "var(--teal)"; e2.currentTarget.style.transform = "translateY(-1px)"; e2.currentTarget.style.boxShadow = "var(--shadow-md)"; }}
                onMouseLeave={e2 => { e2.currentTarget.style.borderColor = "var(--border)"; e2.currentTarget.style.transform = "translateY(0)"; e2.currentTarget.style.boxShadow = "var(--shadow)"; }}
              >
                <div style={{ width: 42, height: 42, borderRadius: "50%", background: "linear-gradient(135deg, var(--teal), var(--blue))", color: "#fff", fontWeight: 800, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {e.empName.charAt(0)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{e.empName}</div>
                  <div style={{ fontSize: 11, color: "var(--slate)", marginTop: 1 }}>{e.empId} · {e.dept}</div>
                </div>
                <div style={{ display: "flex", gap: 14, flexShrink: 0 }}>
                  {[
                    { label: "Earned",  val: e.earned,  color: "var(--green)", bg: "var(--green-lt)" },
                    { label: "Availed", val: e.availed, color: "var(--blue)",  bg: "var(--blue-lt)" },
                    { label: "Balance", val: bal,        color: balColor,       bg: balBg },
                  ].map(s => (
                    <div key={s.label} style={{ textAlign: "center" }}>
                      <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 20, fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.val}</div>
                      <div style={{ fontSize: 9, color: s.color, textTransform: "uppercase", letterSpacing: ".4px", fontWeight: 700, marginTop: 2 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Monthly Breakdown ─────────────────────────────────────────────────────────
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function heatClass(n) {
  if (n === 0) return { bg: "#f1f5f9", color: "#cbd5e1" };
  if (n === 1) return { bg: "var(--teal-lt)", color: "var(--teal)" };
  if (n === 2) return { bg: "#99f6e4", color: "#0f766e" };
  return             { bg: "var(--teal)", color: "#fff" };
}

function computeMonthly(requests) {
  const map = {};
  requests.forEach(r => {
    if (r.status !== "Approved" && r.status !== "Availed") return;
    if (!map[r.empName]) map[r.empName] = Array(12).fill(0);
    try {
      const m = new Date(r.holidayDate + "T00:00:00").getMonth();
      map[r.empName][m]++;
    } catch {}
  });
  return Object.entries(map).sort(([a], [b]) => a.localeCompare(b));
}

export function MonthlyPage({ requests }) {
  const data = computeMonthly(requests);

  return (
    <div className="fade-up">
      <PageHeader title="Monthly Breakdown" subtitle={`Approved + Availed comp-offs per employee · ${new Date().getFullYear()}`} />

      <Card>
        {data.length === 0 ? (
          <div style={{ textAlign: "center", padding: "52px", color: "var(--slate)" }}>No approved records yet.</div>
        ) : (
          <div style={{ overflowX: "auto", padding: "16px 20px" }}>
            <table style={{ borderCollapse: "collapse", width: "100%" }}>
              <thead>
                <tr>
                  <th style={{ textAlign: "left", fontSize: 11, fontWeight: 700, color: "var(--slate)", textTransform: "uppercase", letterSpacing: ".5px", padding: "6px 14px 10px", minWidth: 180 }}>Employee</th>
                  {MONTHS.map(m => (
                    <th key={m} style={{ textAlign: "center", fontSize: 11, fontWeight: 700, color: "var(--slate)", textTransform: "uppercase", letterSpacing: ".5px", padding: "6px 4px 10px", width: 52 }}>{m}</th>
                  ))}
                  <th style={{ textAlign: "center", fontSize: 11, fontWeight: 700, color: "var(--teal)", textTransform: "uppercase", letterSpacing: ".5px", padding: "6px 12px 10px" }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {data.map(([name, counts]) => {
                  const total = counts.reduce((a, b) => a + b, 0);
                  return (
                    <tr key={name} style={{ borderBottom: "1px solid var(--border)" }}>
                      <td style={{ padding: "8px 14px", fontSize: 13, fontWeight: 600 }}>{name}</td>
                      {counts.map((n, i) => {
                        const s = heatClass(n);
                        return (
                          <td key={i} style={{ padding: "5px 4px", textAlign: "center" }}>
                            <div style={{ width: 36, height: 32, borderRadius: 7, background: s.bg, color: s.color, display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: "'Fira Code', monospace", fontSize: 12, fontWeight: 700 }}>
                              {n || ""}
                            </div>
                          </td>
                        );
                      })}
                      <td style={{ textAlign: "center", fontFamily: "'Fira Code', monospace", fontSize: 16, fontWeight: 800, color: "var(--teal)", padding: "8px 12px" }}>{total}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
