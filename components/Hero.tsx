import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-zinc-950 via-zinc-900 to-sky-950 px-4 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
          Marseille · Since day one
        </p>
        <h1 className="text-5xl font-black leading-none tracking-tight text-white sm:text-7xl">
          ARLONG
          <br />
          BARBERSHOP
        </h1>
        <p className="mt-6 max-w-xl text-lg text-zinc-300">
          Fresh cuts for the neighborhood. Students, neighbors, friends from the hood and
          locals — pull up, sit down, leave looking sharp. Fair prices, good vibes.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/#prices"
            className="rounded-full bg-amber-400 px-6 py-3 font-bold text-zinc-950 transition hover:bg-amber-300"
          >
            See Prices
          </Link>
          <Link
            href="/#contact"
            className="rounded-full border border-white/30 px-6 py-3 font-bold text-white transition hover:border-amber-400 hover:text-amber-400"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
