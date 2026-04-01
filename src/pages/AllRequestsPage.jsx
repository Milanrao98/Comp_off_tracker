// src/pages/AllRequestsPage.jsx
import React, { useState, useMemo } from "react";
import { updateRequestStatus } from "../lib/firestoreService";
import { useAuth } from "../hooks/useAuth";
import { Card, Badge, Btn, Table, Tr, Td, Empty, PageHeader } from "../components/UI";
import { format } from "date-fns";
import * as XLSX from "xlsx";

function fmtDate(dateStr) {
  if (!dateStr) return "—";
  try { return format(new Date(dateStr + "T00:00:00"), "dd MMM yyyy"); }
  catch { return dateStr; }
}

function fmtTs(ts) {
  if (!ts?.toDate) return "—";
  try { return format(ts.toDate(), "dd MMM yyyy"); }
  catch { return "—"; }
}

export default function AllRequestsPage({ requests, onToast }) {
  const { user } = useAuth();
  const [statusF, setStatusF] = useState("");
  const [deptF,   setDeptF]   = useState("");
  const [search,  setSearch]  = useState("");

  const filtered = useMemo(() => requests.filter(r => {
    if (statusF && r.status !== statusF) return false;
    if (deptF   && r.dept   !== deptF)   return false;
    if (search) {
      const q = search.toLowerCase();
      if (!r.empName.toLowerCase().includes(q) && !r.empId.toLowerCase().includes(q)) return false;
    }
    return true;
  }), [requests, statusF, deptF, search]);

  async function markAvailed(r) {
    if (!window.confirm(`Mark "${r.empName}" comp-off for ${fmtDate(r.holidayDate)} as Availed?`)) return;
    try {
      await updateRequestStatus(r.id, {
        status: "Availed",
        managerRemarks: "Comp-off availed",
        actionBy: user?.displayName || user?.email || "Manager",
      });
      onToast("🔄 Marked as Availed.", "success");
    } catch (err) {
      onToast("❌ " + err.message, "error");
    }
  }

  function exportExcel() {
    const rows = requests.map(r => ({
      "Request ID":      r.id,
      "Employee ID":     r.empId,
      "Employee Name":   r.empName,
      "Department":      r.dept,
      "Holiday Date":    r.holidayDate,
      "Holiday Name":    r.holidayName,
      "Hours Worked":    r.hoursWorked,
      "Submitted On":    fmtTs(r.submittedAt),
      "Status":          r.status,
      "Manager Remarks": r.managerRemarks,
      "Action By":       r.actionBy,
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, `CompOff ${new Date().getFullYear()}`);

    // Style header row
    const range = XLSX.utils.decode_range(ws["!ref"]);
    for (let c = range.s.c; c <= range.e.c; c++) {
      const cell = ws[XLSX.utils.encode_cell({ r: 0, c })];
      if (cell) cell.s = { font: { bold: true }, fill: { fgColor: { rgb: "0F2744" } } };
    }
    ws["!cols"] = rows.length ? Object.keys(rows[0]).map(k => ({ wch: Math.max(k.length, 14) })) : [];
    XLSX.writeFile(wb, `CompOff_Records_${new Date().getFullYear()}.xlsx`);
    onToast("⬇️ Excel exported!", "success");
  }

  const DEPTS = ["Engineering","Design","Sales","HR","Finance","Marketing","Operations","Product"];

  return (
    <div className="fade-up">
      <PageHeader
        title="All Requests"
        subtitle={`${requests.length} total records · ${filtered.length} shown`}
        action={
          <Btn variant="ghost" onClick={exportExcel} style={{ gap: 6 }}>
            ⬇️ Export Excel
          </Btn>
        }
      />

      <Card>
        {/* Filter bar */}
        <div style={{ padding: "12px 20px", borderBottom: "1px solid var(--border)", display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: "var(--slate)", textTransform: "uppercase", letterSpacing: ".5px" }}>Filter:</span>
          {[
            { value: statusF, set: setStatusF, opts: ["Pending","Approved","Rejected","Availed"], placeholder: "All Status" },
            { value: deptF,   set: setDeptF,   opts: DEPTS, placeholder: "All Depts" },
          ].map((f, i) => (
            <select key={i} value={f.value} onChange={e => f.set(e.target.value)}
              style={{ padding: "7px 11px", border: "1.5px solid var(--border)", borderRadius: 8, fontFamily: "inherit", fontSize: 12, background: "var(--bg)", outline: "none", cursor: "pointer" }}>
              <option value="">{f.placeholder}</option>
              {f.opts.map(o => <option key={o}>{o}</option>)}
            </select>
          ))}
          <input
            placeholder="Search name / ID…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ padding: "7px 11px", border: "1.5px solid var(--border)", borderRadius: 8, fontFamily: "inherit", fontSize: 12, background: "var(--bg)", outline: "none", width: 180 }}
          />
        </div>

        {filtered.length === 0 ? (
          <Empty icon="🔍" message="No records match the current filters." />
        ) : (
          <Table headers={["#","Employee","Dept","Holiday","Date","Hrs","Status","Action"]}>
            {filtered.map((r, i) => (
              <Tr key={r.id}>
                <Td mono muted>{i + 1}</Td>
                <Td>
                  <div style={{ fontWeight: 700 }}>{r.empName}</div>
                  <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 11, color: "var(--slate)" }}>{r.empId}</div>
                </Td>
                <Td muted style={{ fontSize: 12 }}>{r.dept}</Td>
                <Td style={{ fontSize: 12 }}>{r.holidayName}</Td>
                <Td mono>{fmtDate(r.holidayDate)}</Td>
                <Td mono>{r.hoursWorked}h</Td>
                <Td><Badge status={r.status} /></Td>
                <Td>
                  {r.status === "Approved" ? (
                    <Btn variant="ghost" onClick={() => markAvailed(r)} style={{ fontSize: 11, padding: "4px 10px" }}>
                      Mark Availed
                    </Btn>
                  ) : (
                    <span style={{ fontSize: 11, color: "var(--slate)" }}>
                      {r.status === "Rejected" ? "Rejected" : r.status === "Availed" ? "Done ✓" : "Pending…"}
                    </span>
                  )}
                </Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
