"use client";

import { useState } from "react";
import { signIn, signUp } from "@/lib/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const { error } = await signIn(email, password);

    if (error) {
      alert(error.message);
    } else {
      alert("Login OK 🚀");
      window.location.href = "/"; // 🔥 IMPORTANT
    }
  };

  const handleRegister = async () => {
    const { error } = await signUp(email, password);

    if (error) {
      alert(error.message);
    } else {
      alert("Account created 🎉");

      // après inscription → retour login
      window.location.href = "/login";
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0D0D0D] text-white gap-4">
      <h1 className="text-2xl font-bold">Login ScriptLink 🔐</h1>

      <input
        className="p-2 bg-[#1E1E1E] rounded w-64"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="p-2 bg-[#1E1E1E] rounded w-64"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <div className="flex gap-4">
        <button
          onClick={handleLogin}
          className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>

        <button
          onClick={handleRegister}
          className="bg-purple-600 px-4 py-2 rounded hover:bg-purple-700"
        >
          Register
        </button>
      </div>
    </div>
  );
}