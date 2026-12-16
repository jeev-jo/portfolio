import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import Journey from "@/components/Journey";
import Toolkit from "@/components/Toolkit";
import Process from "@/components/Process";
import About from "@/components/About";
import Contact from "@/components/Contact";

// Re-render the static page once a day on Vercel (ISR), so the server HTML
// (what crawlers and link previews read) keeps the experience figure current.
export const revalidate = 86400;

export default function Home() {
  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <Statement />
        <Journey />
        <Toolkit />
        <Process />
        <About />
      </main>
      <Contact />
    </div>
  );
}
