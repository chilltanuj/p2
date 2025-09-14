import { useState } from "react";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      setMessage(res.ok ? `Success! User ID: ${data.user_id}` : data.error || "Registration failed");
    } catch (err) {
      setMessage("Server error: " + err.message);
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-white text-black p-6">
      <h1 className="text-4xl font-bold text-[#0055ff] mb-6">Register</h1>
      <form onSubmit={handleRegister} className="flex flex-col space-y-4 w-80">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-2 border border-gray-400 rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-2 border border-gray-400 rounded"
          required
        />
        <button
          type="submit"
          className="p-2 bg-[#00f7ff] text-white rounded font-bold hover:bg-blue-500"
        >
          Register
        </button>
      </form>
      {message && <p className="mt-4 text-center">{message}</p>}
    </div>
  );
}
