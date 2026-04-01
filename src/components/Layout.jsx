// src/components/Layout.jsx
import React from "react";
import { useAuth } from "../hooks/useAuth";

const NAV = {
  employee: [
    { id: "submit",   icon: "➕", label: "Submit Request" },
    { id: "mine",     icon: "📋", label: "My Requests" },
    { id: "balance",  icon: "💰", label: "My Balance" },
    { id: "monthly",  icon: "📅", label: "Monthly View" },
  ],
  manager: [
    { id: "pending",  icon: "⏳", label: "Pending Approvals", badge: true },
    { id: "all",      icon: "📂", label: "All Requests" },
    { id: "team",     icon: "👥", label: "Team Balance" },
    { id: "monthly",  icon: "📅", label: "Monthly View" },
    { id: "export",   icon: "⬇️", label: "Export Excel" },
  ],
};

export function AppShell({ view, setView, page, setPage, pendingCount, children }) {
  const { user, logout } = useAuth();

  const navItems = NAV[view];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gridTemplateRows: "60px 1fr", minHeight: "100vh" }}>

      {/* ── Topbar ── */}
      <header style={{
        gridColumn: "1 / -1",
        background: "var(--navy)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 28px",
        boxShadow: "0 2px 12px rgba(0,0,0,.25)",
        position: "sticky", top: 0, zIndex: 200,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 34, height: 34, background: "var(--teal)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17 }}>📋</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: "#fff", letterSpacing: "-.3px" }}>CompOff Tracker</div>
            <div style={{ fontSize: 10, color: "#7ea8cc", fontWeight: 500 }}>Holiday Compensation System · {new Date().getFullYear()}</div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* View toggle */}
          <div style={{ display: "flex", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 8, overflow: "hidden" }}>
            {["employee", "manager"].map(v => (
              <button
                key={v}
                onClick={() => { setView(v); setPage(v === "employee" ? "submit" : "pending"); }}
                style={{
                  padding: "6px 16px",
                  fontFamily: "inherit", fontSize: 12, fontWeight: 700,
                  border: "none", cursor: "pointer",
                  background: view === v ? "var(--teal)" : "transparent",
                  color: view === v ? "#fff" : "#7ea8cc",
                  transition: "all .2s",
                }}
              >
                {v === "employee" ? "👤 Employee" : "🔑 Manager"}
              </button>
            ))}
          </div>

          {/* User chip */}
          {user && (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", background: "var(--teal)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff" }}>
                {(user.displayName || user.email || "U").charAt(0).toUpperCase()}
              </div>
              <span style={{ fontSize: 12, color: "#cbd5e1", fontWeight: 600 }}>{user.displayName || user.email}</span>
              <button onClick={logout} style={{ fontSize: 11, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.12)", color: "#94a3b8", padding: "4px 10px", borderRadius: 6, cursor: "pointer", fontFamily: "inherit" }}>
                Sign out
              </button>
            </div>
          )}
        </div>
      </header>

      {/* ── Sidebar ── */}
      <nav style={{
        background: "var(--surface)",
        borderRight: "1px solid var(--border)",
        padding: "20px 14px",
        display: "flex", flexDirection: "column", gap: 3,
      }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: "var(--slate)", textTransform: "uppercase", padding: "8px 12px 6px", marginBottom: 4 }}>
          {view === "employee" ? "Employee" : "Manager"}
        </div>

        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "9px 12px", borderRadius: 9,
              border: "none", cursor: "pointer",
              background: page === item.id ? "var(--teal-lt)" : "transparent",
              color: page === item.id ? "var(--teal)" : "var(--slate)",
              fontFamily: "inherit", fontSize: 13, fontWeight: page === item.id ? 700 : 500,
              transition: "all .15s", width: "100%", textAlign: "left",
            }}
            onMouseEnter={e => { if (page !== item.id) e.currentTarget.style.background = "#f0f9ff"; }}
            onMouseLeave={e => { if (page !== item.id) e.currentTarget.style.background = "transparent"; }}
          >
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.badge && pendingCount > 0 && (
              <span style={{ background: "var(--rose)", color: "#fff", fontSize: 10, fontWeight: 800, padding: "2px 7px", borderRadius: 99, fontFamily: "'Fira Code', monospace" }}>
                {pendingCount}
              </span>
            )}
          </button>
        ))}

        <div style={{ marginTop: "auto", padding: 12, background: "var(--bg)", borderRadius: 10, fontSize: 11, color: "var(--slate)", lineHeight: 1.7 }}>
          <strong style={{ color: "var(--teal)" }}>🔥 Firebase</strong> — all data syncs in real-time to Firestore.
        </div>
      </nav>

      {/* ── Content ── */}
      <main style={{ padding: "28px 32px", overflowY: "auto" }}>
        {children}
      </main>
    </div>
  );
}
