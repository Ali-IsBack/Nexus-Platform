// ============================================================
// NEXUS PLATFORM — CalendarPage.jsx
// Milestone 2: Meeting Scheduling Calendar
// npm install @fullcalendar/react @fullcalendar/daygrid
//             @fullcalendar/timegrid @fullcalendar/interaction
// ============================================================

import { useState, useRef } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin   from "@fullcalendar/daygrid";
import timeGridPlugin  from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import AppShell from "../components/AppShell";

// ── Seed data ────────────────────────────────────────────────
const SEED_EVENTS = [
  { id: "1", title: "Investor Sync",   start: new Date().toISOString().split("T")[0] + "T10:00:00", end: new Date().toISOString().split("T")[0] + "T11:00:00", color: "#6366f1", status: "confirmed" },
  { id: "2", title: "Product Review",  start: new Date().toISOString().split("T")[0] + "T14:00:00", end: new Date().toISOString().split("T")[0] + "T15:00:00", color: "#22d3ee", status: "confirmed" },
];

const SEED_REQUESTS = [
  { id: "r1", from: "Ahmed Raza",  title: "Funding Discussion", date: "Tomorrow, 11:00 AM", status: "pending" },
  { id: "r2", from: "Sara Khan",   title: "Legal Review Call",  date: "Fri, 3:00 PM",       status: "pending" },
];

// ── Full-calendar custom styles injected once ────────────────
const FC_STYLES = `
  .fc { font-family: 'DM Sans', sans-serif; color: var(--text-primary); }
  .fc .fc-toolbar-title { font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 700; }
  .fc .fc-button { background: var(--surface2) !important; border-color: var(--border) !important; color: var(--text-primary) !important; font-size: 0.8rem !important; border-radius: 6px !important; }
  .fc .fc-button:hover { border-color: var(--accent) !important; color: var(--accent) !important; }
  .fc .fc-button-active { background: var(--accent) !important; border-color: var(--accent) !important; color: white !important; }
  .fc .fc-col-header-cell { background: var(--surface2); font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); }
  .fc .fc-daygrid-day { background: var(--surface); }
  .fc .fc-daygrid-day:hover { background: var(--surface2); }
  .fc .fc-daygrid-day-number { color: var(--text-secondary); font-size: 0.8rem; }
  .fc .fc-day-today { background: rgba(99,102,241,0.08) !important; }
  .fc .fc-day-today .fc-daygrid-day-number { color: var(--accent); font-weight: 700; }
  .fc .fc-timegrid-slot { background: var(--surface); }
  .fc .fc-scrollgrid { border-color: var(--border) !important; }
  .fc .fc-scrollgrid td, .fc .fc-scrollgrid th { border-color: var(--border) !important; }
  .fc .fc-timegrid-axis { color: var(--text-muted); font-size: 0.7rem; }
  .fc .fc-event { border-radius: 6px !important; border: none !important; padding: 2px 6px; font-size: 0.78rem; font-weight: 500; cursor: pointer; }
`;

// ── Component ─────────────────────────────────────────────────
export default function CalendarPage() {
  const calendarRef = useRef(null);
  const [events, setEvents]     = useState(SEED_EVENTS);
  const [requests, setRequests] = useState(SEED_REQUESTS);
  const [modal, setModal]       = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [form, setForm] = useState({ title: "", start: "", end: "", type: "availability" });

  // ── Open modal on date click ─────────────────────────────
  const handleDateClick = (info) => {
    setSelectedDate(info.dateStr);
    setForm({ title: "", start: info.dateStr + "T09:00", end: info.dateStr + "T10:00", type: "availability" });
    setModal(true);
  };

  // ── Save new event ───────────────────────────────────────
  const handleSave = () => {
    if (!form.title.trim()) return;
    const color = form.type === "availability" ? "#10b981" : "#6366f1";
    setEvents((prev) => [
      ...prev,
      { id: Date.now().toString(), title: form.title, start: form.start, end: form.end, color, status: "confirmed" }
    ]);
    setModal(false);
  };

  // ── Accept / Decline meeting request ────────────────────
  const handleRequest = (id, action) => {
    if (action === "accept") {
      const req = requests.find((r) => r.id === id);
      setEvents((prev) => [
        ...prev,
        { id: id, title: req.title + " (w/ " + req.from + ")", start: new Date().toISOString().split("T")[0] + "T11:00:00", color: "#f59e0b", status: "confirmed" }
      ]);
    }
    setRequests((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <AppShell title="Meeting Calendar">
      <style>{FC_STYLES}</style>

      <div className="page-header">
        <h2>Scheduling</h2>
        <p>Manage your availability and meeting requests.</p>
      </div>

      <div className="grid" style={{ gridTemplateColumns: "1fr 300px", gap: 20, alignItems: "start" }}>

        {/* ── Calendar ── */}
        <div className="card" style={{ padding: 20 }}>
          <FullCalendar
            ref={calendarRef}
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            initialView="timeGridWeek"
            headerToolbar={{
              left:   "prev,next today",
              center: "title",
              right:  "dayGridMonth,timeGridWeek,timeGridDay",
            }}
            events={events}
            dateClick={handleDateClick}
            selectable
            height="auto"
            slotMinTime="07:00:00"
            slotMaxTime="21:00:00"
          />
        </div>

        {/* ── Sidebar panel ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Add Slot Button */}
          <button className="btn btn-primary" style={{ width: "100%" }} onClick={() => { setForm({ title: "", start: "", end: "", type: "availability" }); setModal(true); }}>
            + Add Availability Slot
          </button>

          {/* Meeting Requests */}
          <div className="card">
            <div className="card-title">Meeting Requests</div>
            {requests.length === 0 && (
              <p style={{ fontSize: "0.8rem", textAlign: "center", padding: "16px 0" }}>No pending requests</p>
            )}
            {requests.map((req) => (
              <div key={req.id} style={{ padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                <div style={{ fontWeight: 600, fontSize: "0.875rem", marginBottom: 2 }}>{req.title}</div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 8 }}>
                  From: {req.from} · {req.date}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn btn-sm btn-primary" onClick={() => handleRequest(req.id, "accept")}>Accept</button>
                  <button className="btn btn-sm btn-danger"  onClick={() => handleRequest(req.id, "decline")}>Decline</button>
                </div>
              </div>
            ))}
          </div>

          {/* Confirmed meetings today */}
          <div className="card">
            <div className="card-title">Today's Meetings</div>
            {events.filter(e => e.start?.startsWith(new Date().toISOString().split("T")[0])).length === 0 && (
              <p style={{ fontSize: "0.8rem", textAlign: "center", padding: "16px 0" }}>Nothing scheduled</p>
            )}
            {events
              .filter(e => e.start?.startsWith(new Date().toISOString().split("T")[0]))
              .map(e => (
                <div key={e.id} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: e.color, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: "0.85rem", fontWeight: 500 }}>{e.title}</div>
                    <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                      {e.start?.split("T")[1]?.slice(0,5)} – {e.end?.split("T")[1]?.slice(0,5)}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* ── Add Event Modal ── */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Add Event</span>
              <button className="modal-close" onClick={() => setModal(false)}>✕</button>
            </div>

            <div className="form-group">
              <label className="form-label">Title</label>
              <input className="form-control" placeholder="e.g. Investor Call" value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })} />
            </div>

            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-control" value={form.type}
                onChange={e => setForm({ ...form, type: e.target.value })}>
                <option value="availability">Availability Slot</option>
                <option value="meeting">Meeting Request</option>
              </select>
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Start</label>
                <input type="datetime-local" className="form-control" value={form.start}
                  onChange={e => setForm({ ...form, start: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">End</label>
                <input type="datetime-local" className="form-control" value={form.end}
                  onChange={e => setForm({ ...form, end: e.target.value })} />
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
              <button className="btn btn-secondary" onClick={() => setModal(false)}>Cancel</button>
              <button className="btn btn-primary"   onClick={handleSave}>Save Event</button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}