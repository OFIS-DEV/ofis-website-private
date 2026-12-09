import Hero from "../components/home/Hero";
import Statement from "../components/home/Statement";
import Principles from "../components/home/Principles";
import FeeLogic from "../components/home/FeeLogic";
import Services from "../components/home/Services";
import Voices from "../components/home/Voices";
import Closing from "../components/home/Closing";

// Home keeps to one argument: what we are, what we believe, why the fee is fixed,
// what we do, who says so, and an invitation. The working method lives on De Essentie,
// the app on MyOrchestra.
export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Principles />
      <FeeLogic />
      <Services />
      <Voices />
      <Closing />
    </>
  );
}
