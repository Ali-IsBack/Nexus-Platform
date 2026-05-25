// ============================================================
// NEXUS PLATFORM — Dashboard.jsx
// Milestone 1: Main dashboard with stat cards
// ============================================================

import AppShell from "../components/AppShell";

const stats = [
  { label: "Total Deals",      value: "24",    change: "+3 this week",  dir: "up"   },
  { label: "Meetings Today",   value: "5",     change: "2 pending",     dir: "warn" },
  { label: "Documents",        value: "38",    change: "6 in review",   dir: "up"   },
  { label: "Wallet Balance",   value: "$12,400", change: "+$800",       dir: "up"   },
];

const recentActivity = [
  { action: "Meeting scheduled",    who: "Ahmed R.",    time: "2m ago",   type: "calendar" },
  { action: "Document signed",      who: "Sara K.",     time: "1h ago",   type: "doc"      },
  { action: "Deal funded",          who: "You",         time: "3h ago",   type: "payment"  },
  { action: "Video call ended",     who: "Team",        time: "Yesterday",type: "video"    },
  { action: "New connection",       who: "Zain M.",     time: "2 days ago",type: "user"    },
];

const typeIcon = { calendar: "📅", doc: "📄", payment: "💳", video: "🎥", user: "👤" };

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("nexus_user") || "{}");

  return (
    <AppShell title="Dashboard">
      {/* Welcome */}
      <div className="page-header">
        <h2>Welcome back, {user.name?.split(" ")[0] || "there"} 👋</h2>
        <p>Here's what's happening on your platform today.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-4" style={{ marginBottom: 28 }}>
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="label">{s.label}</div>
            <div className="value">{s.value}</div>
            <div className={`change ${s.dir === "up" ? "up" : s.dir === "down" ? "down" : ""}`}>
              {s.change}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom row */}
      <div className="grid grid-2">
        {/* Recent Activity */}
        <div className="card">
          <div className="card-title">Recent Activity</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {recentActivity.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: "var(--surface2)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1rem", flexShrink: 0
                }}>
                  {typeIcon[item.type]}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-primary)", fontWeight: 500 }}>
                    {item.action}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    {item.who} · {item.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <div className="card-title">Quick Actions</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { icon: "📅", label: "Schedule a Meeting",   path: "/calendar"  },
              { icon: "🎥", label: "Start Video Call",     path: "/video"     },
              { icon: "📄", label: "Upload Document",      path: "/documents" },
              { icon: "💳", label: "Make a Transfer",      path: "/payments"  },
            ].map((action) => (
              <a
                href={action.path}
                key={action.label}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "10px 14px",
                  background: "var(--surface2)",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--border)",
                  color: "var(--text-primary)",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  textDecoration: "none",
                  transition: "border-color 0.2s"
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "var(--border-hover)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
              >
                <span>{action.icon}</span>
                {action.label}
                <span style={{ marginLeft: "auto", color: "var(--text-muted)" }}>→</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}