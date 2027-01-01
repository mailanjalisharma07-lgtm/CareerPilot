import Link from "next/link";

export default function Hero() {
  return (
    <section className="text-center px-6 py-24">

      <p className="text-indigo-400 mb-4">
        YOUR FUTURE STARTS HERE
      </p>

      <h1 className="text-4xl md:text-6xl font-bold">
        Navigate Your Career
        <span className="block text-indigo-400">
          With Confidence.
        </span>
      </h1>

      <p className="text-gray-400 mt-6 max-w-xl mx-auto">
        Discover career opportunities, identify your skills
        and build a personalized roadmap for your future.
      </p>

      <Link
        href="/dashboard"
        className="inline-block mt-8 bg-indigo-600 hover:bg-indigo-700 px-8 py-3 rounded-xl"
      >
        Explore Your Career
      </Link>

    </section>
  );
}