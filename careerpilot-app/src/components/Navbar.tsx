import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 px-8 py-5 bg-slate-950 text-white border-b border-slate-800">
      <Link href="/" className="text-2xl font-bold text-indigo-400">
        CareerPilot
      </Link>

      <div className="flex gap-5 text-sm">
        <Link href="/">Home</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/about">About</Link>
        <Link href="/login">Login</Link>
      </div>
    </nav>
  );
}