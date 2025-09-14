import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center w-screen sticky top-0 z-10">
      <h1 className="text-xl font-bold text-[#183bd9]">Osto Billing</h1>

      <div className="hidden md:flex space-x-6">
        <Link to="/" className="text-black font-semibold hover:text-[#00f7ff]">Home</Link>
        <Link to="/register" className="text-black font-semibold hover:text-[#00f7ff]">Register</Link>
        <Link to="/login" className="text-black font-semibold hover:text-[#00f7ff]">Login</Link>
        <Link to="/dashboard" className="text-black font-semibold hover:text-[#00f7ff]">Dashboard</Link>
        <Link to="/payments" className="text-black font-semibold hover:text-[#00f7ff]">Payments</Link>
      </div>

      {/* Mobile menu */}
      <div className="md:hidden cursor-pointer" onClick={() => setOpen(!open)}>
        <span className="text-2xl">&#9776;</span>
      </div>

      {open && (
        <div className="absolute top-16 left-0 w-full bg-white flex flex-col items-center md:hidden space-y-2 shadow-md p-4">
          <Link to="/" onClick={() => setOpen(false)} className="w-full text-center p-2 hover:text-[#00f7ff]">Home</Link>
          <Link to="/register" onClick={() => setOpen(false)} className="w-full text-center p-2 hover:text-[#00f7ff]">Register</Link>
          <Link to="/login" onClick={() => setOpen(false)} className="w-full text-center p-2 hover:text-[#00f7ff]">Login</Link>
          <Link to="/dashboard" onClick={() => setOpen(false)} className="w-full text-center p-2 hover:text-[#00f7ff]">Dashboard</Link>
          <Link to="/payments" onClick={() => setOpen(false)} className="w-full text-center p-2 hover:text-[#00f7ff]">Payments</Link>
        </div>
      )}
    </nav>
  );
}
