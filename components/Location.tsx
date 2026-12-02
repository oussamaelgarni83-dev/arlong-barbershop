import { contact } from "@/lib/data";

// Placeholder only — no embedded map, no API keys.
export default function Location() {
  return (
    <section id="location" className="bg-zinc-900 px-4 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-black text-white sm:text-4xl">Find Us</h2>
          <p className="mt-2 text-zinc-400">Right in the neighborhood. Walk-ins welcome.</p>
          <dl className="mt-8 space-y-4 text-zinc-300">
            <div>
              <dt className="text-sm uppercase tracking-wider text-amber-400">Address</dt>
              <dd className="text-lg text-white">{contact.address}</dd>
            </div>
            <div>
              <dt className="text-sm uppercase tracking-wider text-amber-400">Phone</dt>
              <dd className="text-lg text-white">{contact.phone}</dd>
            </div>
            <div>
              <dt className="text-sm uppercase tracking-wider text-amber-400">Hours</dt>
              {contact.hours.map((h) => (
                <dd key={h.days}>
                  {h.days}: <span className="text-white">{h.time}</span>
                </dd>
              ))}
            </div>
          </dl>
        </div>
        <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-sky-500/50 bg-sky-950 p-8 text-center">
          <p className="text-sm uppercase tracking-widest text-sky-300">Map coming soon</p>
          <p className="mt-3 text-xl font-bold text-white">{contact.address}</p>
        </div>
      </div>
    </section>
  );
}
