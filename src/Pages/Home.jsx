import usePageMeta from "../components/usePageMeta";
import PageTransition from "../components/PageTransition";
import Hero from "../sections/Hero";
import Intro from "../sections/Intro";
import ServicesPreview from "../sections/ServicesPreview";
import WhyChooseUs from "../sections/WhyChooseUs";
import Process from "../sections/Process";
import Technologies from "../sections/Technologies";
import CTA from "../sections/CTA";

export default function Home() {
  usePageMeta(
    "Odyssey AI Systems | Web Development & IT Services in Pune",
    "Odyssey AI Systems builds websites, web applications and enterprise software, and offers IT consulting, based in Pune, India."
  );

  return (
    <PageTransition>
      <Hero />
      <Intro />
      <ServicesPreview />
      <WhyChooseUs />
      <Process />
      <Technologies />
      <CTA />
    </PageTransition>
  );
}