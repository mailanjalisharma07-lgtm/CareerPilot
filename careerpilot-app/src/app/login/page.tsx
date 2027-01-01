"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function Login() {
  const [message, setMessage] = useState("");

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <div className="flex justify-center px-6 py-20">

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setMessage("Form validated successfully! Authentication is not connected yet.");
          }}
          className="bg-slate-900 p-8 rounded-2xl w-full max-w-md"
        >

          <h1 className="text-3xl font-bold mb-2">
            Welcome Back
          </h1>

          <p className="text-gray-400 mb-8">
            Continue your career journey.
          </p>

          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            type="email"
            required
            placeholder="Enter your email"
            className="w-full bg-slate-800 p-3 rounded-lg mt-2 mb-5"
          />

          <label htmlFor="password">Password</label>

          <input
            id="password"
            type="password"
            required
            minLength={6}
            placeholder="Enter your password"
            className="w-full bg-slate-800 p-3 rounded-lg mt-2 mb-6"
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 p-3 rounded-lg"
          >
            Sign In
          </button>

          {message && (
            <p className="text-green-400 mt-4">{message}</p>
          )}

        </form>

      </div>
    </main>
  );
}