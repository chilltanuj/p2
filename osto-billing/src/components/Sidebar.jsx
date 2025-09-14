// components/Sidebar.jsx
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#1c1c22] p-6">
      <nav className="flex flex-col space-y-4">
        <Link to="/" className="hover:text-purple-400">Dashboard</Link>
        <Link to="/billing" className="hover:text-purple-400">Billing</Link>
        <Link to="/invoices" className="hover:text-purple-400">Invoices</Link>
        <Link to="/settings" className="hover:text-purple-400">Settings</Link>
      </nav>
    </aside>
  );
}
