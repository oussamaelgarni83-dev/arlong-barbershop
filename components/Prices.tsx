import { prices } from "@/lib/data";

export default function Prices() {
  return (
    <section id="prices" className="bg-zinc-900 px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-black text-white sm:text-4xl">Prices</h2>
        <p className="mt-2 text-zinc-400">
          Student price available — just show your student card.
        </p>
        <ul className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-zinc-950">
          {prices.map((row) => (
            <li key={row.item} className="flex items-center justify-between gap-4 px-6 py-4">
              <span className="font-medium text-white">{row.item}</span>
              <span className="text-right">
                <span className="text-lg font-bold text-amber-400">€{row.price}</span>
                {row.student !== undefined && (
                  <span className="block text-xs text-sky-300">Student €{row.student}</span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
