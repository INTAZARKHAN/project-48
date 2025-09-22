export default function ServicesPage() {
  const services = [
    { title: "Web Development", desc: "Modern, scalable, and robust digital platforms." },
    { title: "UI/UX Design", desc: "User-centric and visually engaging interfaces." },
    { title: "Digital Strategy", desc: "Business-oriented strategies for growth." },
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Services</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div key={i} className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-blue-600">{s.title}</h3>
            <p className="text-gray-600 mt-2">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
