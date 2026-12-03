import Link from "next/link";
import { contact, navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-zinc-950 px-4 pt-14 pb-24 text-zinc-400">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold tracking-widest text-amber-400">{contact.name}</p>
          <p className="mt-2 text-sm">Your neighborhood barbershop in Marseille.</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white">Contact</p>
          <p className="mt-2">Phone: {contact.phone}</p>
          <p>{contact.address}</p>
          {contact.hours.map((h) => (
            <p key={h.days}>
              {h.days}: {h.time}
            </p>
          ))}
        </div>
        <ul className="space-y-1 text-sm">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-amber-400">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs text-zinc-300">
        © {contact.year} {contact.name}. All rights reserved.
      </p>
    </footer>
  );
}
