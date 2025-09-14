import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      setMessage(res.ok ? `Login successful! User ID: ${data.user_id}` : data.message || "Login failed");
    } catch (err) {
      setMessage("Server error: " + err.message);
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-white text-black p-6">
      <h1 className="text-4xl font-bold text-[#000dff] mb-6">Login</h1>
      <form onSubmit={handleLogin} className="flex flex-col space-y-4 w-80">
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
          Login
        </button>
      </form>
      {message && <p className="mt-4 text-center">{message}</p>}
    </div>
  );
}
