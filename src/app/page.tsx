import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Included from "@/components/Included";
import Mailo from "@/components/Mailo";
import ForWho from "@/components/ForWho";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Problem />
      <Included />
      <Mailo />
      <ForWho />
      <Pricing />
      <Footer />
    </main>
  );
}
