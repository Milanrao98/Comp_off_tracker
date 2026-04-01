// src/components/UI.jsx
// Shared primitive components used across the app

import React from "react";

/* ── Card ──────────────────────────────────────────────────────────────────── */
export function Card({ children, style, className = "" }) {
  return (
    <div
      className={className}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow)",
        overflow: "hidden",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function CardHead({ children, style }) {
  return (
    <div
      style={{
        padding: "16px 22px",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function CardBody({ children, style }) {
  return <div style={{ padding: "22px", ...style }}>{children}</div>;
}

/* ── Badge ─────────────────────────────────────────────────────────────────── */
const BADGE_STYLES = {
  Pending:  { bg: "var(--amber-lt)",  color: "var(--amber)"  },
  Approved: { bg: "var(--green-lt)",  color: "var(--green)"  },
  Rejected: { bg: "var(--rose-lt)",   color: "var(--rose)"   },
  Availed:  { bg: "var(--blue-lt)",   color: "var(--blue)"   },
};

export function Badge({ status }) {
  const s = BADGE_STYLES[status] || BADGE_STYLES.Pending;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "3px 10px",
        borderRadius: 99,
        fontSize: 11,
        fontWeight: 800,
        textTransform: "uppercase",
        letterSpacing: ".5px",
        background: s.bg,
        color: s.color,
      }}
    >
      {status}
    </span>
  );
}

/* ── Button ────────────────────────────────────────────────────────────────── */
export function Btn({ children, onClick, variant = "primary", disabled, style, type = "button" }) {
  const base = {
    fontFamily: "inherit",
    fontWeight: 700,
    fontSize: 13,
    border: "none",
    borderRadius: "var(--radius)",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? .5 : 1,
    transition: "all .18s",
    padding: "10px 18px",
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
  };
  const variants = {
    primary: { background: "var(--teal)", color: "#fff", boxShadow: "0 3px 12px rgba(13,148,136,.3)" },
    ghost:   { background: "transparent", color: "var(--teal)", border: "1.5px solid var(--teal)" },
    danger:  { background: "var(--rose-lt)", color: "var(--rose)" },
    success: { background: "var(--green-lt)", color: "var(--green)" },
    navy:    { background: "var(--navy)", color: "#fff" },
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ ...base, ...variants[variant], ...style }}
    >
      {children}
    </button>
  );
}

/* ── Input / Select / Textarea ─────────────────────────────────────────────── */
const fieldBase = {
  width: "100%",
  padding: "10px 13px",
  border: "1.5px solid var(--border)",
  borderRadius: "var(--radius-sm)",
  fontFamily: "inherit",
  fontSize: 13,
  color: "var(--ink)",
  background: "var(--bg)",
  outline: "none",
  transition: "border-color .2s, box-shadow .2s",
};

export function Input({ label, error, ...props }) {
  return (
    <Field label={label} error={error}>
      <input
        style={fieldBase}
        onFocus={e => { e.target.style.borderColor = "var(--teal)"; e.target.style.boxShadow = "0 0 0 3px rgba(13,148,136,.12)"; }}
        onBlur={e  => { e.target.style.borderColor = "var(--border)"; e.target.style.boxShadow = "none"; }}
        {...props}
      />
    </Field>
  );
}

export function Select({ label, error, children, ...props }) {
  return (
    <Field label={label} error={error}>
      <select
        style={{ ...fieldBase, cursor: "pointer" }}
        {...props}
      >
        {children}
      </select>
    </Field>
  );
}

export function Textarea({ label, error, ...props }) {
  return (
    <Field label={label} error={error}>
      <textarea
        style={{ ...fieldBase, resize: "vertical", minHeight: 72 }}
        onFocus={e => { e.target.style.borderColor = "var(--teal)"; e.target.style.boxShadow = "0 0 0 3px rgba(13,148,136,.12)"; }}
        onBlur={e  => { e.target.style.borderColor = "var(--border)"; e.target.style.boxShadow = "none"; }}
        {...props}
      />
    </Field>
  );
}

export function Field({ label, error, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {label && (
        <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "var(--slate)", textTransform: "uppercase", letterSpacing: ".5px", marginBottom: 6 }}>
          {label}
        </label>
      )}
      {children}
      {error && <div style={{ fontSize: 11, color: "var(--rose)", marginTop: 4 }}>{error}</div>}
    </div>
  );
}

/* ── Spinner ───────────────────────────────────────────────────────────────── */
export function Spinner({ size = 20, color = "#fff" }) {
  return (
    <div
      style={{
        width: size, height: size,
        border: `2.5px solid rgba(255,255,255,.25)`,
        borderTopColor: color,
        borderRadius: "50%",
        animation: "spin .65s linear infinite",
        display: "inline-block",
      }}
    />
  );
}

/* ── Stat card ─────────────────────────────────────────────────────────────── */
export function StatCard({ icon, value, label, accentColor, lightColor }) {
  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "18px 20px",
        display: "flex",
        alignItems: "center",
        gap: 14,
        boxShadow: "var(--shadow)",
        borderBottom: `3px solid ${accentColor}`,
        transition: "transform .2s, box-shadow .2s",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "var(--shadow-md)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)";    e.currentTarget.style.boxShadow = "var(--shadow)"; }}
    >
      <div style={{ width: 44, height: 44, borderRadius: 11, background: lightColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
        {icon}
      </div>
      <div>
        <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 26, fontWeight: 700, color: accentColor, lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: 11, color: "var(--slate)", marginTop: 4, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".4px" }}>{label}</div>
      </div>
    </div>
  );
}

/* ── Empty state ───────────────────────────────────────────────────────────── */
export function Empty({ icon = "📭", message }) {
  return (
    <div style={{ textAlign: "center", padding: "52px 24px", color: "var(--slate)" }}>
      <div style={{ fontSize: 42, marginBottom: 12 }}>{icon}</div>
      <p style={{ fontSize: 14 }}>{message}</p>
    </div>
  );
}

/* ── Modal ─────────────────────────────────────────────────────────────────── */
export function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0,
        background: "rgba(15,39,68,.55)",
        backdropFilter: "blur(4px)",
        zIndex: 999,
        display: "flex", alignItems: "center", justifyContent: "center",
        animation: "fadeUp .2s ease",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "var(--surface)",
          borderRadius: "var(--radius-lg)",
          width: 460,
          maxWidth: "95vw",
          boxShadow: "var(--shadow-lg)",
          overflow: "hidden",
        }}
      >
        <div style={{ background: "var(--navy)", padding: "18px 22px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 15, fontWeight: 800, color: "#fff" }}>{title}</span>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#94a3b8", fontSize: 20, cursor: "pointer", lineHeight: 1 }}>✕</button>
        </div>
        <div style={{ padding: 22 }}>{children}</div>
      </div>
    </div>
  );
}

/* ── Toast ─────────────────────────────────────────────────────────────────── */
export function Toast({ message, type = "success", visible }) {
  const colors = { success: "#15803d", error: "#be185d", info: "#2563eb" };
  return (
    <div
      style={{
        position: "fixed", bottom: 24, right: 24, zIndex: 9999,
        background: colors[type],
        color: "#fff", padding: "13px 18px", borderRadius: "var(--radius)",
        fontSize: 13, fontWeight: 600,
        boxShadow: "0 8px 24px rgba(0,0,0,.2)",
        transform: visible ? "translateY(0)" : "translateY(80px)",
        opacity: visible ? 1 : 0,
        transition: "all .3s cubic-bezier(.34,1.56,.64,1)",
        pointerEvents: "none",
        minWidth: 240,
      }}
    >
      {message}
    </div>
  );
}

/* ── Page header ───────────────────────────────────────────────────────────── */
export function PageHeader({ title, subtitle, action }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 }}>
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-.4px" }}>{title}</h1>
        {subtitle && <p style={{ fontSize: 13, color: "var(--slate)", marginTop: 4 }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

/* ── Table ─────────────────────────────────────────────────────────────────── */
export function Table({ headers, children, empty }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {headers.map(h => (
              <th
                key={h}
                style={{
                  background: "var(--navy)",
                  color: "#7ea8cc",
                  padding: "10px 14px",
                  fontSize: 10, fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: ".8px",
                  textAlign: "left",
                  whiteSpace: "nowrap",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
      {empty}
    </div>
  );
}

export function Tr({ children, onClick }) {
  return (
    <tr
      onClick={onClick}
      style={{ borderBottom: "1px solid var(--border)", transition: "background .12s", cursor: onClick ? "pointer" : "default" }}
      onMouseEnter={e => { e.currentTarget.style.background = "#f7fbff"; }}
      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
    >
      {children}
    </tr>
  );
}

export function Td({ children, mono, bold, muted, style }) {
  return (
    <td
      style={{
        padding: "11px 14px",
        fontSize: mono ? 12 : 13,
        fontFamily: mono ? "'Fira Code', monospace" : "inherit",
        fontWeight: bold ? 700 : 400,
        color: muted ? "var(--slate)" : "var(--ink)",
        ...style,
      }}
    >
      {children}
    </td>
  );
}
