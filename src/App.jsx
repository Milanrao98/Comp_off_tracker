// src/App.jsx
import React, { useState, useEffect, useCallback } from "react";
import { AuthProvider, useAuth } from "./hooks/useAuth";
import { listenAllRequests } from "./lib/firestoreService";
import { AppShell } from "./components/Layout";
import { Toast } from "./components/UI";
import AuthPage from "./pages/AuthPage";
import SubmitPage from "./pages/SubmitPage";
import MyRequestsPage from "./pages/MyRequestsPage";
import PendingPage from "./pages/PendingPage";
import AllRequestsPage from "./pages/AllRequestsPage";
import { TeamBalancePage, MonthlyPage } from "./pages/TeamBalancePage";
import "./styles/global.css";

const YEAR = new Date().getFullYear();

function Inner() {
  const { user, loading } = useAuth();
  const [requests, setRequests] = useState([]);
  const [view,     setView]     = useState("employee");
  const [page,     setPage]     = useState("submit");
  const [toast,    setToast]    = useState({ msg: "", type: "success", visible: false });

  useEffect(() => {
    if (!user) return;
    const unsub = listenAllRequests(YEAR, setRequests);
    return unsub;
  }, [user]);

  const showToast = useCallback((msg, type = "success") => {
    setToast({ msg, type, visible: true });
    setTimeout(() => setToast(t => ({ ...t, visible: false })), 3500);
  }, []);

  function handlePageChange(p) {
    if (p === "export") { setPage("all"); return; }
    setPage(p);
  }

  if (loading) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 16 }}>📋</div>
        <div style={{ fontSize: 14, color: "var(--slate)" }}>Loading…</div>
      </div>
    </div>
  );

  if (!user) return <AuthPage />;

  const pendingCount = requests.filter(r => r.status === "Pending").length;
  const pageProps    = { requests, onToast: showToast };

  const pages = {
    submit:  <SubmitPage      {...pageProps} />,
    mine:    <MyRequestsPage  {...pageProps} />,
    balance: <MyRequestsPage  {...pageProps} />,
    pending: <PendingPage     {...pageProps} />,
    all:     <AllRequestsPage {...pageProps} />,
    team:    <TeamBalancePage {...pageProps} />,
    monthly: <MonthlyPage     {...pageProps} />,
  };

  return (
    <AppShell
      view={view} setView={setView}
      page={page} setPage={handlePageChange}
      pendingCount={pendingCount}
    >
      {pages[page] || pages.submit}
      <Toast message={toast.msg} type={toast.type} visible={toast.visible} />
    </AppShell>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Inner />
    </AuthProvider>
  );
}
