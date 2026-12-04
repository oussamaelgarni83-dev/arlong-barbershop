import { galleryTiles } from "@/lib/data";

// Colored placeholder tiles — no real photos.
export default function Gallery() {
  return (
    <section id="gallery" className="bg-zinc-950 px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-black text-white sm:text-4xl">Gallery</h2>
        <p className="mt-2 text-zinc-400">A taste of the work. Real photos coming soon.</p>
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {galleryTiles.map((tile) => (
            <div
              key={tile.label}
              className={`${tile.color} flex aspect-square items-end rounded-2xl p-4`}
            >
              <div className="rounded-xl bg-black/40 px-3 py-2">
                <p className="text-sm font-semibold text-white">{tile.label}</p>
                <p className="mt-0.5 text-xs text-zinc-200">{tile.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
