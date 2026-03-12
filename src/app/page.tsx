// src/app/page.tsx
import Dashboard from "./components/Dashboard";

/**
 * Root page — renders the patient dashboard.
 * Dashboard is a client component that fetches data from /api/patients.
 */
export default function Home() {
  return <Dashboard />;
}
