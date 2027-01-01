"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";

export default function Dashboard() {
  const [career, setCareer] = useState("");
  const [result, setResult] = useState("");

  const roadmaps: Record<string, string> = {
    "AI/ML": "Python → Mathematics → Machine Learning → Deep Learning",
    "Web Development": "HTML → CSS → JavaScript → React → Next.js",
    "Data Science": "Python → SQL → Statistics → Data Visualization",
    "Cybersecurity": "Networking → Linux → Security Fundamentals → Ethical Hacking"
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="max-w-6xl mx-auto p-8">

        <h1 className="text-4xl font-bold">
          Your Career Dashboard
        </h1>

        <p className="text-gray-400 mt-3 mb-8">
          Plan, learn and track your career journey.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <Card icon="🎯" title="Career Goals"
            description="Choose your preferred career path." />

          <Card icon="📚" title="Learning Progress"
            description="Start building industry-ready skills." />

          <Card icon="🚀" title="Your Roadmap"
            description="Follow your personalized learning journey." />
        </div>

        <div className="mt-10 bg-slate-900 rounded-xl p-6">

          <h2 className="text-2xl font-bold mb-5">
            Generate Your Career Roadmap
          </h2>

          <select
            value={career}
            onChange={(e) => {
              setCareer(e.target.value);
              setResult("");
            }}
            className="w-full bg-slate-800 p-3 rounded-lg"
          >
            <option value="">Select your career interest</option>
            <option>AI/ML</option>
            <option>Web Development</option>
            <option>Data Science</option>
            <option>Cybersecurity</option>
          </select>

          <button
            disabled={!career}
            onClick={() => setResult(roadmaps[career])}
            className="mt-5 bg-indigo-600 px-6 py-3 rounded-lg disabled:opacity-50"
          >
            Generate Roadmap
          </button>

          {result && (
            <div className="mt-6 p-5 bg-slate-800 rounded-lg">
              <h3 className="text-indigo-400 font-bold mb-3">
                Your Learning Path
              </h3>
              <p>{result}</p>
            </div>
          )}

        </div>

      </section>

      <Footer />
    </main>
  );
}