import Hero from "../components/home/Hero";
import Statement from "../components/home/Statement";
import Principles from "../components/home/Principles";
import FeeLogic from "../components/home/FeeLogic";
import Services from "../components/home/Services";
import Process from "../components/home/Process";
import Voices from "../components/home/Voices";
import Place from "../components/home/Place";
import AppShowcase from "../components/home/AppShowcase";
import Closing from "../components/home/Closing";

// Redesigned home (Midnight & Rosewood). The previous sections remain in
// components/sections and are still used by the other pages.
export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Principles />
      <FeeLogic />
      <Services />
      <Process />
      <Place />
      <Voices />
      <AppShowcase />
      <Closing />
    </>
  );
}
