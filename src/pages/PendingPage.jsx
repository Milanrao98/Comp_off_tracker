// src/pages/PendingPage.jsx
import React, { useState } from "react";
import { updateRequestStatus } from "../lib/firestoreService";
import { useAuth } from "../hooks/useAuth";
import { Card, Badge, Btn, Modal, Textarea, Table, Tr, Td, Empty, PageHeader, Spinner } from "../components/UI";
import { format } from "date-fns";

function fmtDate(dateStr) {
  if (!dateStr) return "—";
  try { return format(new Date(dateStr + "T00:00:00"), "dd MMM yyyy"); }
  catch { return dateStr; }
}

export default function PendingPage({ requests, onToast }) {
  const { user } = useAuth();
  const pending = requests.filter(r => r.status === "Pending");

  const [selected,  setSelected]  = useState(null);
  const [remarks,   setRemarks]   = useState("");
  const [loading,   setLoading]   = useState(false);

  async function doAction(action) {
    if (!selected) return;
    setLoading(true);
    try {
      await updateRequestStatus(selected.id, {
        status: action,
        managerRemarks: remarks,
        actionBy: user?.displayName || user?.email || "Manager",
      });
      onToast(`✅ Request ${action.toLowerCase()} successfully.`, "success");
      setSelected(null); setRemarks("");
    } catch (err) {
      onToast("❌ " + err.message, "error");
    }
    setLoading(false);
  }

  return (
    <div className="fade-up">
      <PageHeader
        title="Pending Approvals"
        subtitle={`${pending.length} request(s) awaiting your review`}
      />

      <Card>
        {pending.length === 0 ? (
          <Empty icon="🎉" message="All caught up! No pending requests right now." />
        ) : (
          <Table headers={["#","Employee","Dept","Holiday","Date","Hrs","Submitted","Action"]}>
            {pending.map((r, i) => (
              <Tr key={r.id}>
                <Td mono muted>{i + 1}</Td>
                <Td>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{r.empName}</div>
                  <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 11, color: "var(--slate)" }}>{r.empId}</div>
                </Td>
                <Td muted style={{ fontSize: 12 }}>{r.dept}</Td>
                <Td>{r.holidayName}</Td>
                <Td mono>{fmtDate(r.holidayDate)}</Td>
                <Td mono>{r.hoursWorked}h</Td>
                <Td mono muted>{r.submittedAt?.toDate ? format(r.submittedAt.toDate(), "dd MMM") : "—"}</Td>
                <Td>
                  <Btn variant="success" onClick={() => { setSelected(r); setRemarks(""); }} style={{ fontSize: 11, padding: "5px 12px" }}>
                    Review
                  </Btn>
                </Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>

      {/* Review Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title="Review Comp-Off Request">
        {selected && (
          <>
            <div style={{ background: "var(--bg)", borderRadius: 10, padding: "14px 16px", marginBottom: 18, fontSize: 13, lineHeight: 1.8 }}>
              <div style={{ marginBottom: 6 }}>
                <strong style={{ fontSize: 15 }}>{selected.empName}</strong>
                <span style={{ color: "var(--slate)", fontSize: 12, marginLeft: 8 }}>{selected.empId} · {selected.dept}</span>
              </div>
              <div style={{ color: "var(--slate)" }}>📅 <strong style={{ color: "var(--ink)" }}>{selected.holidayName}</strong> &nbsp;·&nbsp; {fmtDate(selected.holidayDate)}</div>
              <div style={{ color: "var(--slate)" }}>⏱ {selected.hoursWorked} hours worked</div>
              {selected.submittedRemarks && (
                <div style={{ marginTop: 8, fontStyle: "italic", color: "var(--slate)", borderLeft: "3px solid var(--teal)", paddingLeft: 10 }}>
                  "{selected.submittedRemarks}"
                </div>
              )}
            </div>
            <Textarea
              label="Manager Remarks (optional)"
              placeholder="Add a note for the employee…"
              value={remarks}
              onChange={e => setRemarks(e.target.value)}
            />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 8 }}>
              <Btn variant="success" onClick={() => doAction("Approved")} disabled={loading} style={{ justifyContent: "center", padding: "11px" }}>
                {loading ? <Spinner color="var(--green)" /> : "✅ Approve"}
              </Btn>
              <Btn variant="danger" onClick={() => doAction("Rejected")} disabled={loading} style={{ justifyContent: "center", padding: "11px" }}>
                {loading ? <Spinner color="var(--rose)" /> : "❌ Reject"}
              </Btn>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
