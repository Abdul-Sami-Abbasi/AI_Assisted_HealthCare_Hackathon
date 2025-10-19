// SignupForm.jsx - Updated
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  async function handleSignup(e) {
    e.preventDefault();
    setMsg("Creating account...");

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setMsg(data.msg || "Signup failed 😔"); // Updated message
        return;
      }

      localStorage.setItem("hm_token", data.token);
      setMsg("Signup successful! Redirecting... 🎉"); // Updated message
      setTimeout(() => navigate("/home"), 1000);
    } catch (error) {
      console.error(error);
      setMsg("Server error 💔"); // Updated message
    }
  }

  return (
    <form onSubmit={handleSignup}>
      {/* Removed the local h2 since AuthPage now handles the title */}

      <input
        type="text"
        placeholder="Full Name"
        // Updated styling for dark background
        className="w-full p-3 border border-gray-600 rounded-lg mb-4 bg-slate-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Email"
        // Updated styling for dark background
        className="w-full p-3 border border-gray-600 rounded-lg mb-4 bg-slate-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        // Updated styling for dark background
        className="w-full p-3 border border-gray-600 rounded-lg mb-6 bg-slate-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button
        // Updated button to use the homepage gradient style
        className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-[1.01] shadow-lg shadow-cyan-500/30"
      >
        Sign Up
      </button>

      {/* Updated message style for dark background */}
      <p className="text-sm text-center mt-4 text-gray-300 font-medium">{msg}</p>
    </form>
  );
}