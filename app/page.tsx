import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Prices from "@/components/Prices";
import Gallery from "@/components/Gallery";
import Location from "@/components/Location";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Services />
      <Prices />
      <Gallery />
      <Location />
    </main>
  );
}
