export default function PortfolioPage() {
  const projects = [
    { name: "E-commerce Platform", tech: "Next.js, Tailwind" },
    { name: "AI Chatbot", tech: "TypeScript, OpenAI API" },
    { name: "Corporate Dashboard", tech: "React, Tailwind" },
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Portfolio</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div key={i} className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold">{p.name}</h3>
            <p className="text-gray-600">Tech Used: {p.tech}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
