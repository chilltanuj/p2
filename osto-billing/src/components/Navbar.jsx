import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gray-800 shadow-md p-4 flex justify-between items-center w-screen sticky top-0 z-10">
      <h1 className="text-xl font-bold text-[#007BFF]">Osto Billing</h1>

      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-6">
        <Link to="/" className="text-white font-semibold hover:text-[#007BFF]">Home</Link>
        <Link to="/register" className="text-white font-semibold hover:text-[#007BFF]">Register</Link>
        <Link to="/login" className="text-white font-semibold hover:text-[#007BFF]">Login</Link>
        <Link to="/dashboard" className="text-white font-semibold hover:text-[#007BFF]">Dashboard</Link>
        <Link to="/payments" className="text-white font-semibold hover:text-[#007BFF]">Payments</Link>
      </div>

      {/* Mobile menu toggle */}
      <div className="md:hidden cursor-pointer" onClick={() => setOpen(!open)}>
        <span className="text-2xl text-white">&#9776;</span>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-gray-800 flex flex-col items-center md:hidden space-y-2 shadow-md p-4">
          <Link to="/" onClick={() => setOpen(false)} className="w-full text-center p-2 text-white hover:text-[#007BFF]">Home</Link>
          <Link to="/register" onClick={() => setOpen(false)} className="w-full text-center p-2 text-white hover:text-[#007BFF]">Register</Link>
          <Link to="/login" onClick={() => setOpen(false)} className="w-full text-center p-2 text-white hover:text-[#007BFF]">Login</Link>
          <Link to="/dashboard" onClick={() => setOpen(false)} className="w-full text-center p-2 text-white hover:text-[#007BFF]">Dashboard</Link>
          <Link to="/payments" onClick={() => setOpen(false)} className="w-full text-center p-2 text-white hover:text-[#007BFF]">Payments</Link>
        </div>
      )}
    </nav>
  );
}
