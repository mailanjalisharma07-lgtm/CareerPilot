import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="max-w-4xl mx-auto px-6 py-20">

        <h1 className="text-4xl font-bold text-indigo-400 mb-6">
          About CareerPilot
        </h1>

        <p className="text-gray-300 text-lg leading-relaxed">
          CareerPilot is a career guidance platform designed
          to help students explore career opportunities,
          identify essential skills and plan their professional journey.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">
          Our Mission
        </h2>

        <p className="text-gray-400">
          To make career planning accessible, structured
          and personalized for every student.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">
          Technologies Used
        </h2>

        <div className="flex flex-wrap gap-3">
          {["Next.js", "React", "TypeScript", "Tailwind CSS", "Git"].map(
            (tech) => (
              <span key={tech}
                className="bg-slate-800 px-4 py-2 rounded-lg">
                {tech}
              </span>
            )
          )}
        </div>

      </section>

      <Footer />
    </main>
  );
}