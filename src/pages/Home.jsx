import { Helmet } from "react-helmet-async";
import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseUs";
import KeyHighlights from "../components/KeyHighlights";
import Segments from "../components/Segments";
import BrandLogos from "../components/BrandLogos";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Om EV Motors - Trusted EV Parts Distribution Partner | Dealer Pricing | Chennai</title>
        <meta name="description" content="Om EV Motors - Your trusted supplier of genuine EV spare parts in Chennai. We offer EV batteries, chargers, e-rickshaw parts, bike spares, and conversion kits. Dealer pricing, genuine stock, and PAN-India delivery. Contact: +91 7397 711 169" />
        <meta name="keywords" content="EV parts Chennai, electric vehicle spares, EV batteries, EV chargers, EV conversion kits, e-rickshaw parts, EV bike parts, lithium batteries, BLDC motors, Om EV Motors, Kodungaiyur EV parts, Tamil Nadu EV spare parts" />
        <link rel="canonical" href="https://omevmotors.com/" />
      </Helmet>
      <Hero />
      <WhyChooseUs />
            <KeyHighlights />
      <Segments />
      <BrandLogos />
    </>
  );
}
