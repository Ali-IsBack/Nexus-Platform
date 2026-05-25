// ============================================================
// NEXUS PLATFORM — GuidedTour.jsx
// Milestone 7: Guided walkthrough using react-joyride
// npm install react-joyride
// ============================================================

import Joyride, { STATUS } from "react-joyride";

// ── Tour steps — targets must match IDs/classnames in your UI ─
const TOUR_STEPS = [
  {
    target:  "body",
    content: "👋 Welcome to Nexus! Let's take a quick tour of the platform.",
    placement: "center",
    disableBeacon: true,
  },
  {
    target:  ".sidebar",
    content: "📌 This is your main navigation. Use it to jump between Calendar, Video, Documents, Payments, and Security.",
    placement: "right",
  },
  {
    target:  '[href="/calendar"]',
    content: "📅 The Calendar lets you add availability slots and accept or decline meeting requests from investors/entrepreneurs.",
    placement: "right",
  },
  {
    target:  '[href="/video"]',
    content: "🎥 Start or join HD video calls here. You can mute, turn off your camera, or share your screen.",
    placement: "right",
  },
  {
    target:  '[href="/documents"]',
    content: "📄 The Document Chamber lets you upload contracts, preview PDFs, and e-sign with a signature pad.",
    placement: "right",
  },
  {
    target:  '[href="/payments"]',
    content: "💳 Manage your wallet here — deposit, withdraw, transfer funds, or invest directly in an entrepreneur's deal.",
    placement: "right",
  },
  {
    target:  '[href="/security"]',
    content: "🔒 Update your password and manage 2FA settings in the Security section.",
    placement: "right",
  },
  {
    target:  ".topbar",
    content: "🔔 Keep an eye on the notification bell for new meeting requests and document updates.",
    placement: "bottom",
  },
];

// ── Joyride custom styles ─────────────────────────────────────
const JOYRIDE_STYLES = {
  options: {
    primaryColor: "#6366f1",
    backgroundColor: "#1e293b",
    textColor: "#f1f5f9",
    arrowColor: "#1e293b",
    overlayColor: "rgba(0,0,0,0.55)",
    zIndex: 1000,
  },
  buttonNext: {
    backgroundColor: "#6366f1",
    borderRadius: 8,
    fontSize: "0.85rem",
    fontWeight: 600,
    padding: "8px 16px",
  },
  buttonBack: {
    color: "#94a3b8",
    fontSize: "0.85rem",
  },
  buttonSkip: {
    color: "#94a3b8",
    fontSize: "0.85rem",
  },
  tooltip: {
    borderRadius: 14,
    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
    border: "1px solid rgba(99,102,241,0.2)",
    maxWidth: 320,
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.875rem",
  },
  tooltipTitle: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
  },
};

// ── GuidedTour Component ──────────────────────────────────────
// Props:
//   run     {boolean} — whether to run the tour
//   onEnd   {function} — called when tour finishes/skips
export default function GuidedTour({ run, onEnd }) {
  const handleCallback = ({ status }) => {
    if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
      onEnd?.();
    }
  };

  return (
    <Joyride
      steps={TOUR_STEPS}
      run={run}
      continuous
      showProgress
      showSkipButton
      scrollToFirstStep
      callback={handleCallback}
      styles={JOYRIDE_STYLES}
    />
  );
}