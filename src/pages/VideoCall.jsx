// ============================================================
// NEXUS PLATFORM — VideoCall.jsx
// Milestone 3: Video Calling Section (Frontend Mock + Real Camera)
// No extra npm installs needed — uses native browser APIs
// ============================================================

import { useState, useEffect, useRef } from "react";
import AppShell from "../components/AppShell";

// ── Mock participants ─────────────────────────────────────────
const PARTICIPANTS = [
  { id: 1, name: "Ahmed Raza",  role: "Investor",     initials: "AR", color: "#6366f1" },
  { id: 2, name: "Sara Khan",   role: "Entrepreneur", initials: "SK", color: "#22d3ee" },
  { id: 3, name: "Zain Malik",  role: "Advisor",      initials: "ZM", color: "#10b981" },
];

export default function VideoCallPage() {
  const localVideoRef   = useRef(null);
  const screenVideoRef  = useRef(null);

  const [callActive, setCallActive]       = useState(false);
  const [audioOn,    setAudioOn]          = useState(true);
  const [videoOn,    setVideoOn]          = useState(true);
  const [sharing,    setSharing]          = useState(false);
  const [stream,     setStream]           = useState(null);
  const [screenStream, setScreenStream]   = useState(null);
  const [callTime,   setCallTime]         = useState(0);
  const [chatOpen,   setChatOpen]         = useState(false);
  const [messages,   setMessages]         = useState([
    { from: "Ahmed Raza", text: "Hey, can everyone hear me?", time: "10:01 AM" },
    { from: "Sara Khan",  text: "Yes! Loud and clear 👍",     time: "10:02 AM" },
  ]);
  const [chatInput, setChatInput] = useState("");
  const timerRef = useRef(null);

  // ── Format seconds → mm:ss ───────────────────────────────
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  // ── Start Call ───────────────────────────────────────────
  const startCall = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setStream(s);
      if (localVideoRef.current) localVideoRef.current.srcObject = s;
      setCallActive(true);
      timerRef.current = setInterval(() => setCallTime((t) => t + 1), 1000);
    } catch {
      // Camera not available — start mock call anyway
      setCallActive(true);
      timerRef.current = setInterval(() => setCallTime((t) => t + 1), 1000);
    }
  };

  // ── End Call ─────────────────────────────────────────────
  const endCall = () => {
    stream?.getTracks().forEach((t) => t.stop());
    screenStream?.getTracks().forEach((t) => t.stop());
    setStream(null); setScreenStream(null);
    setCallActive(false); setSharing(false);
    clearInterval(timerRef.current);
    setCallTime(0);
  };

  // ── Toggle Audio ─────────────────────────────────────────
  const toggleAudio = () => {
    stream?.getAudioTracks().forEach((t) => { t.enabled = !audioOn; });
    setAudioOn(!audioOn);
  };

  // ── Toggle Video ─────────────────────────────────────────
  const toggleVideo = () => {
    stream?.getVideoTracks().forEach((t) => { t.enabled = !videoOn; });
    setVideoOn(!videoOn);
  };

  // ── Screen Share ─────────────────────────────────────────
  const toggleScreenShare = async () => {
    if (sharing) {
      screenStream?.getTracks().forEach((t) => t.stop());
      setScreenStream(null); setSharing(false);
    } else {
      try {
        const s = await navigator.mediaDevices.getDisplayMedia({ video: true });
        setScreenStream(s);
        if (screenVideoRef.current) screenVideoRef.current.srcObject = s;
        setSharing(true);
        s.getVideoTracks()[0].onended = () => { setSharing(false); setScreenStream(null); };
      } catch { /* user cancelled */ }
    }
  };

  // ── Send chat message ─────────────────────────────────────
  const sendMessage = () => {
    if (!chatInput.trim()) return;
    const now = new Date();
    setMessages((prev) => [...prev, {
      from: "You",
      text: chatInput,
      time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }]);
    setChatInput("");
  };

  useEffect(() => () => { clearInterval(timerRef.current); stream?.getTracks().forEach(t => t.stop()); }, []);

  // ─────────────────────────────────────────────────────────
  return (
    <AppShell title="Video Call">
      <div className="page-header">
        <h2>Video Calling</h2>
        <p>HD video meetings with investors and entrepreneurs.</p>
      </div>

      {!callActive ? (
        /* ── Pre-call lobby ── */
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div className="card" style={{ maxWidth: 480, width: "100%", textAlign: "center", padding: 40 }}>
            <div style={{ fontSize: "4rem", marginBottom: 16 }}>🎥</div>
            <h3 style={{ marginBottom: 8 }}>Ready to join?</h3>
            <p style={{ marginBottom: 24 }}>Your camera and microphone will be requested.</p>

            {/* Participant avatars */}
            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 28 }}>
              {PARTICIPANTS.map((p) => (
                <div key={p.id} title={p.name} style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: p.color,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.8rem", fontWeight: 700, color: "white"
                }}>{p.initials}</div>
              ))}
              <div style={{
                width: 44, height: 44, borderRadius: "50%",
                background: "var(--surface2)", border: "1px dashed var(--border)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "0.75rem", color: "var(--text-muted)"
              }}>+2</div>
            </div>

            <button className="btn btn-primary" style={{ width: "100%", padding: "12px" }} onClick={startCall}>
              🟢 Start / Join Call
            </button>
          </div>
        </div>
      ) : (
        /* ── Active call ── */
        <div style={{ display: "flex", gap: 16, height: "calc(100vh - 200px)", minHeight: 500 }}>

          {/* Video grid */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>

            {/* Main video area */}
            <div style={{ flex: 1, display: "grid", gridTemplateColumns: sharing ? "1fr 1fr" : "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 10 }}>

              {/* Local video (you) */}
              <div style={{ position: "relative", background: "var(--surface)", borderRadius: 12, overflow: "hidden", border: "2px solid var(--accent)" }}>
                {stream && videoOn
                  ? <video ref={localVideoRef} autoPlay muted playsInline style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scaleX(-1)" }} />
                  : <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--surface2)" }}>
                      <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", fontWeight: 700 }}>
                        {JSON.parse(localStorage.getItem("nexus_user") || "{}").name?.slice(0,2).toUpperCase() || "ME"}
                      </div>
                    </div>
                }
                <div style={{ position: "absolute", bottom: 8, left: 10, fontSize: "0.72rem", background: "rgba(0,0,0,0.6)", color: "white", padding: "2px 8px", borderRadius: 6 }}>
                  You {!audioOn && "🔇"} {!videoOn && "📵"}
                </div>
                <div style={{ position: "absolute", top: 8, right: 8, background: "var(--accent)", borderRadius: 6, padding: "2px 8px", fontSize: "0.65rem", color: "white", fontWeight: 700 }}>LIVE</div>
              </div>

              {/* Other participants (mock) */}
              {PARTICIPANTS.slice(0, sharing ? 1 : 3).map((p) => (
                <div key={p.id} style={{ position: "relative", background: "var(--surface2)", borderRadius: 12, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--border)" }}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ width: 56, height: 56, borderRadius: "50%", background: p.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", fontWeight: 700, color: "white", margin: "0 auto 8px" }}>
                      {p.initials}
                    </div>
                    <div style={{ fontSize: "0.8rem", fontWeight: 600 }}>{p.name}</div>
                    <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{p.role}</div>
                  </div>
                  <div style={{ position: "absolute", bottom: 8, left: 10, fontSize: "0.72rem", background: "rgba(0,0,0,0.6)", color: "white", padding: "2px 8px", borderRadius: 6 }}>{p.name}</div>
                </div>
              ))}

              {/* Screen share tile */}
              {sharing && (
                <div style={{ position: "relative", background: "#000", borderRadius: 12, overflow: "hidden", border: "2px solid var(--accent2)", gridColumn: "span 1" }}>
                  <video ref={screenVideoRef} autoPlay playsInline style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  <div style={{ position: "absolute", top: 8, left: 10, fontSize: "0.72rem", background: "rgba(0,0,0,0.7)", color: "white", padding: "2px 8px", borderRadius: 6 }}>🖥 Screen Share</div>
                </div>
              )}
            </div>

            {/* ── Controls bar ── */}
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              {/* Timer */}
              <div style={{ fontFamily: "monospace", fontSize: "1rem", color: "var(--accent)", fontWeight: 700, minWidth: 60 }}>
                {fmt(callTime)}
              </div>

              {/* Buttons */}
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  onClick={toggleAudio}
                  className="btn btn-secondary"
                  style={{ borderColor: audioOn ? "var(--border)" : "var(--danger)", color: audioOn ? "var(--text-primary)" : "var(--danger)" }}
                  title={audioOn ? "Mute" : "Unmute"}
                >
                  {audioOn ? "🎙 Mute" : "🔇 Unmuted"}
                </button>

                <button
                  onClick={toggleVideo}
                  className="btn btn-secondary"
                  style={{ borderColor: videoOn ? "var(--border)" : "var(--danger)", color: videoOn ? "var(--text-primary)" : "var(--danger)" }}
                  title={videoOn ? "Turn off camera" : "Turn on camera"}
                >
                  {videoOn ? "📹 Video" : "📵 Video Off"}
                </button>

                <button
                  onClick={toggleScreenShare}
                  className="btn btn-secondary"
                  style={{ borderColor: sharing ? "var(--accent2)" : "var(--border)", color: sharing ? "var(--accent2)" : "var(--text-primary)" }}
                >
                  {sharing ? "⏹ Stop Share" : "🖥 Share Screen"}
                </button>

                <button
                  onClick={() => setChatOpen(!chatOpen)}
                  className="btn btn-secondary"
                  style={{ borderColor: chatOpen ? "var(--accent)" : "var(--border)" }}
                >
                  💬 Chat
                </button>
              </div>

              <button className="btn btn-danger" onClick={endCall}>
                📵 End Call
              </button>
            </div>
          </div>

          {/* ── Chat sidebar ── */}
          {chatOpen && (
            <div className="card" style={{ width: 280, display: "flex", flexDirection: "column", padding: 0, overflow: "hidden" }}>
              <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.9rem" }}>
                💬 Meeting Chat
              </div>
              <div style={{ flex: 1, overflowY: "auto", padding: 12, display: "flex", flexDirection: "column", gap: 10 }}>
                {messages.map((m, i) => (
                  <div key={i} style={{ textAlign: m.from === "You" ? "right" : "left" }}>
                    <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginBottom: 3 }}>{m.from} · {m.time}</div>
                    <div style={{
                      display: "inline-block", maxWidth: "80%",
                      background: m.from === "You" ? "var(--accent)" : "var(--surface2)",
                      color: m.from === "You" ? "white" : "var(--text-primary)",
                      padding: "6px 10px", borderRadius: 8, fontSize: "0.82rem"
                    }}>{m.text}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: 10, borderTop: "1px solid var(--border)", display: "flex", gap: 6 }}>
                <input
                  className="form-control"
                  placeholder="Type a message..."
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && sendMessage()}
                  style={{ flex: 1, padding: "7px 10px", fontSize: "0.8rem" }}
                />
                <button className="btn btn-primary btn-sm" onClick={sendMessage}>→</button>
              </div>
            </div>
          )}
        </div>
      )}
    </AppShell>
  );
}