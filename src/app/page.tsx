import { Providers } from "@/components/Providers";
import { Preloader } from "@/components/Preloader";
import { Cursor } from "@/components/Cursor";
import { Blobs } from "@/components/Blobs";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveals } from "@/components/Reveals";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { Masters } from "@/components/sections/Masters";
import { Manifesto } from "@/components/sections/Manifesto";
import { Promos } from "@/components/sections/Promos";
import { Reviews } from "@/components/sections/Reviews";
import { Contacts } from "@/components/sections/Contacts";

export default function Home() {
  return (
    <Providers>
      <Preloader />
      <Cursor />
      <Blobs />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Masters />
        <Manifesto />
        <Promos />
        <Reviews />
        <Contacts />
      </main>
      <Footer />
      {/* last on purpose: its triggers are created after the portfolio pin */}
      <Reveals />
    </Providers>
  );
}
