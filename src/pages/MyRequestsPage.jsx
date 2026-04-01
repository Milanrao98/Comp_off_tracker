// src/pages/MyRequestsPage.jsx
import React from "react";
import { useAuth } from "../hooks/useAuth";
import { Card, Badge, Table, Tr, Td, Empty, PageHeader } from "../components/UI";
import { format } from "date-fns";

function fmtDate(dateStr) {
  if (!dateStr) return "—";
  try { return format(new Date(dateStr + "T00:00:00"), "dd MMM yyyy"); }
  catch { return dateStr; }
}

export default function MyRequestsPage({ requests }) {
  const { user } = useAuth();

  // Match by empId embedded in displayName or filter by uid
  const match   = user?.displayName?.match(/\((\w+)\)$/);
  const myEmpId = match?.[1] || "";
  const mine    = myEmpId
    ? requests.filter(r => r.empId === myEmpId)
    : requests.filter(r => r.submittedByUid === user?.uid);

  const earned  = mine.filter(r => r.status === "Approved" || r.status === "Availed").length;
  const availed = mine.filter(r => r.status === "Availed").length;
  const balance = earned - availed;

  return (
    <div className="fade-up">
      <PageHeader title="My Requests" subtitle={`Showing ${mine.length} request(s) for your account`} />

      {/* Balance strip */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 22, maxWidth: 520 }}>
        {[
          { icon: "🏆", val: earned,  label: "Earned",  color: "var(--green)", bg: "var(--green-lt)" },
          { icon: "🔄", val: availed, label: "Availed", color: "var(--blue)",  bg: "var(--blue-lt)" },
          { icon: "💰", val: balance, label: "Balance", color: balance > 0 ? "var(--teal)" : balance === 0 ? "var(--amber)" : "var(--rose)", bg: balance > 0 ? "var(--teal-lt)" : balance === 0 ? "var(--amber-lt)" : "var(--rose-lt)" },
        ].map(s => (
          <div key={s.label} style={{ background: s.bg, borderRadius: 14, padding: "18px 16px", textAlign: "center" }}>
            <div style={{ fontSize: 22 }}>{s.icon}</div>
            <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 32, fontWeight: 800, color: s.color, lineHeight: 1.1 }}>{s.val}</div>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".4px", color: s.color + "99", marginTop: 3 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <Card>
        {mine.length === 0 ? (
          <Empty icon="📭" message="No requests found. Submit your first comp-off request!" />
        ) : (
          <Table headers={["#","Holiday","Date","Hours","Submitted","Status","Manager Note"]}>
            {mine.map((r, i) => (
              <Tr key={r.id}>
                <Td mono muted>{i + 1}</Td>
                <Td bold>{r.holidayName}</Td>
                <Td mono>{fmtDate(r.holidayDate)}</Td>
                <Td mono>{r.hoursWorked}h</Td>
                <Td mono muted>{r.submittedAt?.toDate ? format(r.submittedAt.toDate(), "dd MMM yyyy") : "—"}</Td>
                <Td><Badge status={r.status} /></Td>
                <Td muted style={{ fontSize: 12, maxWidth: 220 }}>{r.managerRemarks || "—"}</Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
