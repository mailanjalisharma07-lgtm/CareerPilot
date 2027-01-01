type CardProps = {
  title: string;
  description: string;
  icon: string;
};

export default function Card({
  title,
  description,
  icon
}: CardProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-indigo-500 transition">

      <div className="text-4xl mb-4">{icon}</div>

      <h2 className="text-xl font-semibold mb-3">
        {title}
      </h2>

      <p className="text-gray-400">
        {description}
      </p>

    </div>
  );
}