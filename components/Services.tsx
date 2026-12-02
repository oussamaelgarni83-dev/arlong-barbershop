import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="bg-zinc-950 px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-black text-white sm:text-4xl">Services</h2>
        <p className="mt-2 text-zinc-400">Everything you need to stay fresh.</p>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl border border-white/10 bg-zinc-900 p-6 transition hover:border-amber-400/60"
            >
              <h3 className="text-xl font-bold text-amber-400">{service.title}</h3>
              <p className="mt-2 text-zinc-300">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
