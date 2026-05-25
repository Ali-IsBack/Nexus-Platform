// ============================================================
// NEXUS PLATFORM — Payments.jsx
// Milestone 5: Payment Section (Mock UI)
// No extra packages needed — pure React state
// ============================================================

import { useState } from "react";
import AppShell from "../components/AppShell";
// ── Mock entrepreneurs for "Fund a Deal" ─────────────────────
const ENTREPRENEURS = [
  { id: "e1", name: "Sara Khan",   startup: "MediLink AI"    },
  { id: "e2", name: "Zain Malik",  startup: "GreenChain"     },
  { id: "e3", name: "Ali Hassan",  startup: "EduBotics"      },
];

// ── Seed transaction history ──────────────────────────────────
const SEED_TX = [
  { id: "t1", type: "Deposit",      amount: 5000,  sender: "Bank Transfer",  receiver: "Wallet",       status: "Completed", date: "May 3, 2026"  },
  { id: "t2", type: "Deal Funding", amount: -2000, sender: "You",            receiver: "Sara Khan",    status: "Completed", date: "May 2, 2026"  },
  { id: "t3", type: "Withdrawal",   amount: -500,  sender: "Wallet",         receiver: "Bank Account", status: "Completed", date: "Apr 30, 2026" },
  { id: "t4", type: "Transfer",     amount: -300,  sender: "You",            receiver: "Zain Malik",   status: "Pending",   date: "Apr 29, 2026" },
  { id: "t5", type: "Deposit",      amount: 10000, sender: "Stripe Payment", receiver: "Wallet",       status: "Completed", date: "Apr 28, 2026" },
];

const STATUS_STYLES = {
  Completed: { color: "#10b981", bg: "rgba(16,185,129,0.1)",  border: "rgba(16,185,129,0.3)"  },
  Pending:   { color: "#f59e0b", bg: "rgba(245,158,11,0.1)",  border: "rgba(245,158,11,0.3)"  },
  Failed:    { color: "#ef4444", bg: "rgba(239,68,68,0.1)",   border: "rgba(239,68,68,0.3)"   },
};

export default function Payments() {
  const [balance,      setBalance]      = useState(12200);
  const [transactions, setTransactions] = useState(SEED_TX);
  const [activeTab,    setActiveTab]    = useState("deposit");  // deposit | withdraw | transfer | fund
  const [amount,       setAmount]       = useState("");
  const [recipient,    setRecipient]    = useState("");
  const [dealTarget,   setDealTarget]   = useState(ENTREPRENEURS[0].id);
  const [toast,        setToast]        = useState(null);

  // ── Show toast ───────────────────────────────────────────
  const showToast = (msg, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3000);
  };

  // ── Submit transaction ───────────────────────────────────
  const handleSubmit = () => {
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) return showToast("Enter a valid amount", false);

    if ((activeTab === "withdraw" || activeTab === "transfer" || activeTab === "fund") && amt > balance) {
      return showToast("Insufficient balance", false);
    }

    let newTx = { id: "t" + Date.now(), date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), status: "Completed" };

    switch (activeTab) {
      case "deposit":
        newTx = { ...newTx, type: "Deposit",    amount: +amt,  sender: "Bank Transfer",  receiver: "Wallet" };
        setBalance(b => b + amt);
        break;
      case "withdraw":
        newTx = { ...newTx, type: "Withdrawal", amount: -amt,  sender: "Wallet",         receiver: "Bank Account" };
        setBalance(b => b - amt);
        break;
      case "transfer":
        if (!recipient.trim()) return showToast("Enter a recipient", false);
        newTx = { ...newTx, type: "Transfer",   amount: -amt,  sender: "You",            receiver: recipient, status: "Pending" };
        setBalance(b => b - amt);
        break;
      case "fund":
        const ent = ENTREPRENEURS.find(e => e.id === dealTarget);
        newTx = { ...newTx, type: "Deal Funding", amount: -amt, sender: "You", receiver: ent.name + " (" + ent.startup + ")" };
        setBalance(b => b - amt);
        break;
    }

    setTransactions(prev => [newTx, ...prev]);
    setAmount(""); setRecipient("");
    showToast("Transaction successful ✓");
  };

  const tabLabels = { deposit: "💰 Deposit", withdraw: "🏦 Withdraw", transfer: "↗️ Transfer", fund: "🤝 Fund a Deal" };

  return (
    <AppShell title="Payments">
      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", top: 20, right: 20, zIndex: 999,
          padding: "12px 20px", borderRadius: 10,
          background: toast.ok ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)",
          border: "1px solid " + (toast.ok ? "rgba(16,185,129,0.4)" : "rgba(239,68,68,0.4)"),
          color: toast.ok ? "#10b981" : "#ef4444",
          fontWeight: 500, fontSize: "0.875rem",
          backdropFilter: "blur(8px)"
        }}>
          {toast.msg}
        </div>
      )}

      <div className="page-header">
        <h2>Payments</h2>
        <p>Manage your wallet, transfers, and deal funding.</p>
      </div>

      {/* ── Wallet Balance Hero ── */}
      <div style={{
        background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(34,211,238,0.1))",
        border: "1px solid rgba(99,102,241,0.3)",
        borderRadius: 20,
        padding: "28px 32px",
        marginBottom: 24,
        display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600, marginBottom: 6 }}>
            Wallet Balance
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: "2.8rem", fontWeight: 800 }}>
            ${balance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </div>
          <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 4 }}>
            {transactions.filter(t => t.status === "Pending").length} pending transaction(s)
          </div>
        </div>
        <div style={{ fontSize: "4rem", opacity: 0.6 }}>💳</div>
      </div>

      <div className="grid grid-2" style={{ marginBottom: 24, alignItems: "start" }}>

        {/* ── Action Card ── */}
        <div className="card">
          {/* Tabs */}
          <div style={{ display: "flex", gap: 4, marginBottom: 20, flexWrap: "wrap" }}>
            {Object.entries(tabLabels).map(([k, v]) => (
              <button key={k} className="btn btn-sm"
                style={{
                  background: activeTab === k ? "var(--accent)" : "var(--surface2)",
                  color:      activeTab === k ? "white" : "var(--text-secondary)",
                  border:     "1px solid " + (activeTab === k ? "var(--accent)" : "var(--border)")
                }}
                onClick={() => setActiveTab(k)}
              >{v}</button>
            ))}
          </div>

          {/* Amount */}
          <div className="form-group">
            <label className="form-label">Amount (USD)</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", fontWeight: 700 }}>$</span>
              <input
                className="form-control"
                type="number"
                min="1"
                placeholder="0.00"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                style={{ paddingLeft: 28 }}
              />
            </div>
          </div>

          {/* Transfer recipient */}
          {activeTab === "transfer" && (
            <div className="form-group">
              <label className="form-label">Recipient Name / Email</label>
              <input className="form-control" placeholder="e.g. Ahmed Raza" value={recipient} onChange={e => setRecipient(e.target.value)} />
            </div>
          )}

          {/* Fund a Deal — entrepreneur picker */}
          {activeTab === "fund" && (
            <div className="form-group">
              <label className="form-label">Select Entrepreneur</label>
              <select className="form-control" value={dealTarget} onChange={e => setDealTarget(e.target.value)}>
                {ENTREPRENEURS.map(e => (
                  <option key={e.id} value={e.id}>{e.name} — {e.startup}</option>
                ))}
              </select>

              {/* Fund deal preview */}
              {amount && (
                <div style={{ marginTop: 12, padding: "10px 14px", background: "var(--surface2)", borderRadius: 8, border: "1px solid var(--border)", fontSize: "0.8rem" }}>
                  <div style={{ marginBottom: 4, color: "var(--text-muted)" }}>Deal summary</div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Investor (You)</span>
                    <span>→</span>
                    <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{ENTREPRENEURS.find(e => e.id === dealTarget)?.name}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                    <span>Amount</span>
                    <span style={{ fontWeight: 700, color: "#10b981" }}>${parseFloat(amount || 0).toLocaleString()}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          <button className="btn btn-primary" style={{ width: "100%", marginTop: 4 }} onClick={handleSubmit}>
            {activeTab === "deposit"  ? "💰 Deposit Funds"    :
             activeTab === "withdraw" ? "🏦 Withdraw Funds"   :
             activeTab === "transfer" ? "↗️ Send Transfer"    :
             "🤝 Fund This Deal"}
          </button>
        </div>

        {/* ── Quick Stats ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { label: "Total Deposited",  value: "$" + transactions.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0).toLocaleString(),    color: "#10b981" },
            { label: "Total Withdrawn",  value: "$" + Math.abs(transactions.filter(t => t.type === "Withdrawal").reduce((s, t) => s + t.amount, 0)).toLocaleString(), color: "#ef4444" },
            { label: "Deals Funded",     value: transactions.filter(t => t.type === "Deal Funding").length.toString(), color: "#6366f1" },
            { label: "Pending",          value: transactions.filter(t => t.status === "Pending").length.toString(),    color: "#f59e0b" },
          ].map(s => (
            <div key={s.label} className="card" style={{ padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 500 }}>{s.label}</span>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: s.color, fontSize: "1.1rem" }}>{s.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Transaction History ── */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--border)", fontFamily: "var(--font-display)", fontWeight: 700 }}>
          Transaction History
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Amount</th>
                <th>Sender</th>
                <th>Receiver</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => {
                const st = STATUS_STYLES[tx.status];
                return (
                  <tr key={tx.id}>
                    <td style={{ fontWeight: 500, color: "var(--text-primary)" }}>{tx.type}</td>
                    <td style={{ fontWeight: 700, color: tx.amount >= 0 ? "#10b981" : "#ef4444", fontFamily: "var(--font-display)" }}>
                      {tx.amount >= 0 ? "+" : ""}${Math.abs(tx.amount).toLocaleString()}
                    </td>
                    <td>{tx.sender}</td>
                    <td>{tx.receiver}</td>
                    <td>
                      <span style={{ padding: "2px 10px", borderRadius: 99, fontSize: "0.7rem", fontWeight: 600, background: st.bg, color: st.color, border: "1px solid " + st.border }}>
                        {tx.status}
                      </span>
                    </td>
                    <td style={{ fontSize: "0.8rem" }}>{tx.date}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}