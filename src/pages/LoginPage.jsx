// ============================================================
// NEXUS PLATFORM — LoginPage.jsx
// Milestone 6: Multi-step Login with 2FA + Password Strength
// npm install zxcvbn
// ============================================================

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import zxcvbn from "zxcvbn";

const FAKE_OTP = "123456"; // Demo OTP

// ── Password strength bar ─────────────────────────────────────
function PasswordStrength({ password }) {
  if (!password) return null;
  const result = zxcvbn(password);
  const score  = result.score; // 0-4
  const labels = ["Very Weak", "Weak", "Fair", "Strong", "Very Strong"];
  const colors = ["#ef4444",   "#f59e0b", "#f59e0b", "#10b981", "#10b981"];

  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
        {[0,1,2,3].map(i => (
          <div key={i} style={{
            flex: 1, height: 4, borderRadius: 2,
            background: i <= score - 1 ? colors[score] : "var(--surface2)",
            transition: "background 0.3s"
          }} />
        ))}
      </div>
      <div style={{ fontSize: "0.72rem", color: colors[score] || "var(--text-muted)", fontWeight: 500 }}>
        {labels[score]}
        {result.feedback.suggestions[0] && (
          <span style={{ color: "var(--text-muted)", fontWeight: 400 }}> — {result.feedback.suggestions[0]}</span>
        )}
      </div>
    </div>
  );
}

// ── OTP Input (6 boxes) ───────────────────────────────────────
function OTPInput({ value, onChange }) {
  const digits = value.split("").concat(Array(6).fill("")).slice(0, 6);
  const refs   = Array.from({ length: 6 }, () => null);

  const handleKey = (i, e) => {
    const v = e.target.value.replace(/\D/g, "").slice(-1);
    const arr = [...digits];
    arr[i] = v;
    onChange(arr.join(""));
    if (v && i < 5) document.getElementById("otp-" + (i+1))?.focus();
    if (e.key === "Backspace" && !v && i > 0) document.getElementById("otp-" + (i-1))?.focus();
  };

  return (
    <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
      {digits.map((d, i) => (
        <input
          key={i}
          id={"otp-" + i}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={d}
          onChange={e => handleKey(i, e)}
          onKeyDown={e => e.key === "Backspace" && !d && i > 0 && (document.getElementById("otp-" + (i-1))?.focus())}
          style={{
            width: 48, height: 56, textAlign: "center",
            fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 700,
            background: d ? "var(--accent-glow)" : "var(--surface2)",
            border: "1px solid " + (d ? "var(--accent)" : "var(--border)"),
            borderRadius: 10, color: "var(--text-primary)", outline: "none",
            transition: "border-color 0.2s, background 0.2s"
          }}
        />
      ))}
    </div>
  );
}

// ── LoginPage Component ───────────────────────────────────────
export default function LoginPage() {
  const navigate = useNavigate();
  const [step,      setStep]      = useState(1);  // 1=credentials, 2=OTP
  const [form,      setForm]      = useState({ email: "", password: "", role: "investor" });
  const [otp,       setOtp]       = useState("");
  const [showPass,  setShowPass]  = useState(false);
  const [error,     setError]     = useState("");
  const [loading,   setLoading]   = useState(false);

  // ── Step 1: Validate credentials ─────────────────────────
  const handleLogin = () => {
    setError("");
    if (!form.email.trim())      return setError("Please enter your email.");
    if (!form.password.trim())   return setError("Please enter your password.");
    if (!/\S+@\S+\.\S+/.test(form.email)) return setError("Invalid email format.");
    const strength = zxcvbn(form.password).score;
    if (strength < 1) return setError("Password too weak — try something stronger.");

    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(2); }, 1000);
  };

  // ── Step 2: Verify OTP ────────────────────────────────────
  const handleOTP = () => {
    setError("");
    if (otp.length < 6) return setError("Enter the 6-digit OTP.");
    if (otp !== FAKE_OTP) return setError("Incorrect OTP. (Hint: use 123456)");

    setLoading(true);
    setTimeout(() => {
      localStorage.setItem("nexus_user", JSON.stringify({
        name: form.email.split("@")[0].replace(/\./g, " ").replace(/\b\w/g, c => c.toUpperCase()),
        email: form.email,
        role:  form.role,
        token: "mock_token_" + Date.now()
      }));
      setLoading(false);
      navigate("/dashboard");
    }, 800);
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "var(--primary)", padding: 20,
      backgroundImage: "radial-gradient(circle at 20% 50%, rgba(99,102,241,0.08) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(34,211,238,0.06) 0%, transparent 50%)"
    }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        {/* Logo */}
        <div style={{
          textAlign: "center", marginBottom: 36,
          fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "2rem",
          background: "linear-gradient(135deg, #6366f1, #22d3ee)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
        }}>NEXUS</div>

        {/* Step indicator */}
        <div style={{ display: "flex", gap: 8, marginBottom: 28, alignItems: "center", justifyContent: "center" }}>
          {["Credentials", "Verify OTP"].map((label, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 700, fontSize: "0.8rem",
                background: step > i + 1 ? "#10b981" : step === i + 1 ? "var(--accent)" : "var(--surface2)",
                color: step >= i + 1 ? "white" : "var(--text-muted)",
                border: step === i + 1 ? "2px solid var(--accent)" : "1px solid var(--border)"
              }}>
                {step > i + 1 ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: "0.78rem", color: step === i + 1 ? "var(--text-primary)" : "var(--text-muted)", fontWeight: step === i + 1 ? 600 : 400 }}>
                {label}
              </span>
              {i < 1 && <div style={{ width: 32, height: 1, background: step > 1 ? "var(--accent)" : "var(--border)" }} />}
            </div>
          ))}
        </div>

        {/* Card */}
        <div className="card" style={{ padding: 28 }}>

          {step === 1 && (
            <>
              <h3 style={{ marginBottom: 4 }}>Sign in</h3>
              <p style={{ marginBottom: 20, fontSize: "0.85rem" }}>Enter your credentials to continue</p>

              {/* Role selector */}
              <div className="form-group">
                <label className="form-label">I am a</label>
                <div style={{ display: "flex", gap: 8 }}>
                  {["investor", "entrepreneur"].map(r => (
                    <button key={r} className="btn"
                      style={{
                        flex: 1, textTransform: "capitalize",
                        background: form.role === r ? "var(--accent-glow)" : "var(--surface2)",
                        color:      form.role === r ? "var(--accent)" : "var(--text-secondary)",
                        border:     "1px solid " + (form.role === r ? "rgba(99,102,241,0.4)" : "var(--border)")
                      }}
                      onClick={() => setForm({ ...form, role: r })}
                    >
                      {r === "investor" ? "💼" : "🚀"} {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-control" type="email" placeholder="you@example.com"
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div style={{ position: "relative" }}>
                  <input
                    className="form-control"
                    type={showPass ? "text" : "password"}
                    placeholder="Your password"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    onKeyDown={e => e.key === "Enter" && handleLogin()}
                    style={{ paddingRight: 40 }}
                  />
                  <button onClick={() => setShowPass(!showPass)} style={{
                    position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer",
                    color: "var(--text-muted)", fontSize: "0.9rem"
                  }}>
                    {showPass ? "🙈" : "👁"}
                  </button>
                </div>
                <PasswordStrength password={form.password} />
              </div>

              {error && <div style={{ color: "#ef4444", fontSize: "0.8rem", marginBottom: 12, padding: "8px 12px", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 6 }}>{error}</div>}

              <button className="btn btn-primary" style={{ width: "100%", padding: 11 }} onClick={handleLogin} disabled={loading}>
                {loading ? "Verifying..." : "Continue →"}
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <h3 style={{ marginBottom: 4, textAlign: "center" }}>Two-Factor Auth</h3>
              <p style={{ marginBottom: 24, fontSize: "0.85rem", textAlign: "center" }}>
                Enter the 6-digit OTP sent to <strong style={{ color: "var(--text-primary)" }}>{form.email}</strong>
              </p>

              <div style={{ marginBottom: 20 }}>
                <OTPInput value={otp} onChange={setOtp} />
              </div>

              {/* Demo hint */}
              <div style={{ textAlign: "center", fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 16 }}>
                Demo OTP: <span style={{ fontFamily: "monospace", color: "var(--accent)", fontWeight: 700 }}>123456</span>
              </div>

              {error && <div style={{ color: "#ef4444", fontSize: "0.8rem", marginBottom: 12, padding: "8px 12px", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 6, textAlign: "center" }}>{error}</div>}

              <button className="btn btn-primary" style={{ width: "100%", padding: 11 }} onClick={handleOTP} disabled={loading || otp.length < 6}>
                {loading ? "Verifying..." : "Verify & Sign In"}
              </button>

              <button className="btn btn-secondary" style={{ width: "100%", marginTop: 10 }} onClick={() => { setStep(1); setOtp(""); setError(""); }}>
                ← Back
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}