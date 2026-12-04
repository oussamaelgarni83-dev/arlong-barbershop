// Single source of truth for site content.
// NOTE: phone number and address below are FAKE placeholders — replace before going live.

export const contact = {
  name: "ARLONG BARBERSHOP",
  year: 2026, // static on purpose: Cache Components forbids new Date() during prerender
  phone: "+33 6 00 00 00 00", // fake number
  address: "12 Rue Example, 13001 Marseille", // placeholder address
  hours: [
    { days: "Monday – Saturday", time: "10:00 – 20:00" },
    { days: "Sunday", time: "Closed" },
  ],
};

export const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#prices", label: "Prices" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#location", label: "Location" },
  { href: "/#contact", label: "Contact" },
];

export const services = [
  { title: "Classic Cut", description: "Clean scissor or clipper cut, styled the way you like it." },
  { title: "Fade", description: "Low, mid, high or skin fade — sharp and smooth every time." },
  { title: "Beard Trim", description: "Shape, line and tidy your beard with a razor finish." },
  { title: "Line-Up", description: "Crisp edges on the hairline and neck between cuts." },
  { title: "Kids Cut", description: "Patient, friendly cuts for the little ones (under 12)." },
  { title: "Hot Towel Shave", description: "Old-school straight razor shave with a hot towel." },
];

export const prices = [
  { item: "Classic Cut", price: 15, student: 12 },
  { item: "Fade", price: 18, student: 15 },
  { item: "Beard Trim", price: 8 },
  { item: "Cut + Beard", price: 22, student: 19 },
  { item: "Kids Cut (under 12)", price: 10 },
  { item: "Line-Up", price: 5 },
  { item: "Hot Towel Shave", price: 15 },
];

// Colored placeholders instead of real photos.
export const galleryTiles = [
  { label: "Skin Fade", description: "Zero-to-top clean fade", color: "bg-amber-500" },
  { label: "Beard Shape-Up", description: "Sharp cheek lines", color: "bg-sky-700" },
  { label: "Classic Cut", description: "Tailored scissor cut", color: "bg-zinc-700" },
  { label: "Line-Up", description: "Razor-sharp hairline", color: "bg-rose-700" },
  { label: "Kids Cut", description: "Clean, gentle trim", color: "bg-emerald-700" },
  { label: "The Shop", description: "Fresh, welcoming chairs", color: "bg-indigo-700" },
];
