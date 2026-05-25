// ============================================================
// NEXUS PLATFORM — AppShell.jsx
// Milestone 1: Main layout wrapper with sidebar + topbar
// Usage: Wrap every page with <AppShell title="Page Title">
// ============================================================

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

// ── Nav Items ────────────────────────────────────────────────
const NAV = [
  {
    section: "Main",
    items: [
      { label: "Dashboard",   path: "/dashboard",  icon: "⊞" },
      { label: "Calendar",    path: "/calendar",   icon: "📅" },
      { label: "Video Call",  path: "/video",      icon: "🎥" },
    ],
  },
  {
    section: "Workspace",
    items: [
      { label: "Documents",   path: "/documents",  icon: "📄" },
      { label: "Payments",    path: "/payments",   icon: "💳" },
    ],
  },
  {
    section: "Account",
    items: [
      { label: "Security",    path: "/security",   icon: "🔒" },
      { label: "Settings",    path: "/settings",   icon: "⚙️" },
    ],
  },
];

// ── AppShell Component ────────────────────────────────────────
export default function AppShell({ children, title = "Dashboard" }) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Read role from localStorage (set during login)
  const user = JSON.parse(localStorage.getItem("nexus_user") || "{}");
  const initials = user.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "NX";

  return (
    <div className="app-shell">
      {/* ── Sidebar ── */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-logo">NEXUS</div>

        <nav className="sidebar-nav">
          {NAV.map((section) => (
            <div key={section.section}>
              <div className="nav-section-label">{section.section}</div>
              {section.items.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className="icon">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-card">
            <div className="avatar">{initials}</div>
            <div className="user-info">
              <div className="name">{user.name || "User"}</div>
              <div className="role">{user.role || "member"}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <div className="main-content">
        {/* Topbar */}
        <header className="topbar">
          {/* Mobile menu toggle */}
          <button
            className="btn-icon topbar-btn"
            style={{ display: "none" }} /* shown via CSS on mobile */
            onClick={() => setSidebarOpen(!sidebarOpen)}
            id="menu-toggle"
          >
            ☰
          </button>
          <span className="topbar-title">{title}</span>

          <div className="topbar-actions">
            {/* Notification bell with dot */}
            <button className="topbar-btn badge-dot" title="Notifications">🔔</button>
            {/* Avatar */}
            <div className="avatar" style={{ width: 32, height: 32, fontSize: "0.7rem" }}>
              {initials}
            </div>
          </div>
        </header>

        {/* Page content injected here */}
        <main className="page">{children}</main>
      </div>
    </div>
  );
}