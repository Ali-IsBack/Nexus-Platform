// ============================================================
// NEXUS PLATFORM — ProtectedRoute.jsx
// Milestone 6: Role-based route protection
// Wrap any route element with this to require login
// ============================================================

import { Navigate } from "react-router-dom";

// Usage in App.jsx:
// <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
// <Route path="/payments"  element={<ProtectedRoute roles={["investor"]}><Payments /></ProtectedRoute>} />

export default function ProtectedRoute({ children, roles }) {
  const user = JSON.parse(localStorage.getItem("nexus_user") || "null");

  // Not logged in → redirect to login
  if (!user || !user.token) {
    return <Navigate to="/login" replace />;
  }

  // Role-restricted route and user doesn't have required role
  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}