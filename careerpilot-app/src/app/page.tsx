import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <Hero />

      <section className="max-w-6xl mx-auto px-6 pb-20">

        <h2 className="text-3xl font-bold text-center mb-10">
          How CareerPilot Helps You
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <Card
            icon="🎯"
            title="Career Discovery"
            description="Explore career paths based on your interests and goals."
          />

          <Card
            icon="📊"
            title="Skill Assessment"
            description="Identify your strengths and areas for improvement."
          />

          <Card
            icon="🚀"
            title="Personalized Roadmap"
            description="Build a structured learning plan for your dream career."
          />

        </div>

      </section>

      <Footer />

    </main>
  );
}