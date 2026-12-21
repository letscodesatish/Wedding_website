import Cover from "@/components/Cover";
import GateIntro from "@/components/GateIntro";
import GaneshIntro from "@/components/GaneshIntro";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Couple from "@/components/Couple";
import Events from "@/components/Events";
import Gallery from "@/components/Gallery";
import Family from "@/components/Family";
import Rsvp from "@/components/Rsvp";
import Footer from "@/components/Footer";
import MusicToggle from "@/components/MusicToggle";
import MusicProvider from "@/components/MusicProvider";

export default function Home() {
  return (
    <MusicProvider>
      <GateIntro />
      <GaneshIntro />
      <Cover />
      <Navbar />
      <main>
        <Hero />
        <Couple />
        <Events />
        <Gallery />
        <Family />
        <Rsvp />
      </main>
      <Footer />
      <MusicToggle />
    </MusicProvider>
  );
}
