const services = [
  {
    title: "Web & ERP Systems",
    desc: "Custom web and enterprise systems tailored to your business processes.",
  },
  {
    title: "AI & RAG Solutions",
    desc: "Deploy LLM-powered AI assistants and retrieval-augmented generation tools.",
  },
  {
    title: "Payment Gateway Integration",
    desc: "Integrate secure and compliant payment workflows with ease.",
  },
  {
    title: "Security & Database Consulting",
    desc: "Ensure your infrastructure is optimized, secure, and scalable.",
  },
];

export default function ServicesPage() {
  return (
    <section className="py-20 px-8">
      <h1 className="text-4xl font-bold text-center mb-12">Our Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {services.map((s, i) => (
          <div
            key={i}
            className="p-6 border rounded-xl shadow-sm hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
            <p className="text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
