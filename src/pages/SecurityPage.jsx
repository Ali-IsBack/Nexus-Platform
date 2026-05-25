// ============================================================
// NEXUS PLATFORM — SecurityPage.jsx
// Milestone 6: Security settings page
// npm install zxcvbn
// ============================================================

import { useState } from "react";
import zxcvbn from "zxcvbn";
import AppShell from "../components/AppShell";

function StrengthBar({ password }) {
  if (!password) return null;
  const score  = zxcvbn(password).score;
  const labels = ["Very Weak", "Weak", "Fair", "Strong", "Very Strong"];
  const colors = ["#ef4444", "#f59e0b", "#f59e0b", "#10b981", "#10b981"];
  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
        {[0,1,2,3].map(i => (
          <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= score - 1 ? colors[score] : "var(--surface2)", transition: "background 0.3s" }} />
        ))}
      </div>
      <div style={{ fontSize: "0.72rem", color: colors[score], fontWeight: 500 }}>{labels[score]}</div>
    </div>
  );
}

export default function SecurityPage() {
  const [passwords, setPasswords] = useState({ current: "", newPass: "", confirm: "" });
  const [show, setShow] = useState({ current: false, newPass: false, confirm: false });
  const [twoFA, setTwoFA] = useState(true);
  const [sessions] = useState([
    { device: "Chrome on Windows", location: "Karachi, PK", time: "Now",       current: true  },
    { device: "Safari on iPhone",  location: "Lahore, PK",  time: "2 days ago", current: false },
  ]);
  const [toast, setToast] = useState(null);

  const showToast = (msg, ok = true) => { setToast({ msg, ok }); setTimeout(() => setToast(null), 3000); };

  const handlePasswordChange = () => {
    if (!passwords.current) return showToast("Enter current password", false);
    if (zxcvbn(passwords.newPass).score < 2) return showToast("New password is too weak", false);
    if (passwords.newPass !== passwords.confirm) return showToast("Passwords don't match", false);
    showToast("Password updated successfully ✓");
    setPasswords({ current: "", newPass: "", confirm: "" });
  };

  return (
    <AppShell title="Security">
      {toast && (
        <div style={{ position: "fixed", top: 20, right: 20, zIndex: 999, padding: "12px 20px", borderRadius: 10, background: toast.ok ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)", border: "1px solid " + (toast.ok ? "rgba(16,185,129,0.4)" : "rgba(239,68,68,0.4)"), color: toast.ok ? "#10b981" : "#ef4444", fontWeight: 500, fontSize: "0.875rem" }}>
          {toast.msg}
        </div>
      )}

      <div className="page-header"><h2>Security Settings</h2><p>Manage your password, 2FA, and active sessions.</p></div>

      <div className="grid grid-2" style={{ alignItems: "start" }}>
        {/* Password */}
        <div className="card">
          <div className="card-title">Change Password</div>
          {["current", "newPass", "confirm"].map((field, i) => (
            <div className="form-group" key={field}>
              <label className="form-label">
                {field === "current" ? "Current Password" : field === "newPass" ? "New Password" : "Confirm New Password"}
              </label>
              <div style={{ position: "relative" }}>
                <input
                  className="form-control"
                  type={show[field] ? "text" : "password"}
                  placeholder={field === "current" ? "Your current password" : field === "newPass" ? "New strong password" : "Repeat new password"}
                  value={passwords[field]}
                  onChange={e => setPasswords({ ...passwords, [field]: e.target.value })}
                  style={{ paddingRight: 40 }}
                />
                <button onClick={() => setShow({ ...show, [field]: !show[field] })}
                  style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
                  {show[field] ? "🙈" : "👁"}
                </button>
              </div>
              {field === "newPass" && <StrengthBar password={passwords.newPass} />}
            </div>
          ))}
          <button className="btn btn-primary" style={{ width: "100%" }} onClick={handlePasswordChange}>Update Password</button>
        </div>

        {/* 2FA + Sessions */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* 2FA toggle */}
          <div className="card">
            <div className="card-title">Two-Factor Authentication</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: 2 }}>Authenticator App (OTP)</div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>6-digit code required on every login</div>
              </div>
              {/* Toggle switch */}
              <div
                onClick={() => setTwoFA(!twoFA)}
                style={{ width: 48, height: 26, borderRadius: 99, background: twoFA ? "var(--accent)" : "var(--surface2)", border: "1px solid " + (twoFA ? "var(--accent)" : "var(--border)"), position: "relative", cursor: "pointer", transition: "background 0.2s" }}
              >
                <div style={{ position: "absolute", top: 3, left: twoFA ? 24 : 3, width: 18, height: 18, borderRadius: "50%", background: "white", transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.3)" }} />
              </div>
            </div>
            <div style={{ padding: "10px 14px", background: twoFA ? "rgba(16,185,129,0.08)" : "rgba(239,68,68,0.08)", borderRadius: 8, border: "1px solid " + (twoFA ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)"), fontSize: "0.78rem", color: twoFA ? "#10b981" : "#ef4444" }}>
              {twoFA ? "✅ 2FA is enabled — your account is protected" : "⚠️ 2FA is disabled — your account is less secure"}
            </div>
          </div>

          {/* Active Sessions */}
          <div className="card">
            <div className="card-title">Active Sessions</div>
            {sessions.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: i < sessions.length - 1 ? "1px solid var(--border)" : "none" }}>
                <div>
                  <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: 2 }}>
                    {s.device} {s.current && <span style={{ marginLeft: 6, padding: "1px 8px", borderRadius: 99, fontSize: "0.65rem", background: "rgba(16,185,129,0.12)", color: "#10b981", border: "1px solid rgba(16,185,129,0.3)", fontWeight: 700 }}>Current</span>}
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{s.location} · {s.time}</div>
                </div>
                {!s.current && (
                  <button className="btn btn-sm btn-danger" onClick={() => showToast("Session revoked")}>Revoke</button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}