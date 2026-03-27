import Navbar from "../components/Navbar";
import HeroBanner from "../components/HeroBanner";
import WhyGlamAura from "../components/WhyGlamAura";
import LookLenceBanner from "../components/LookLenceBanner";
import ReviewBanner from "../components/ReviewBanner";
import Footer from "../components/Footer";
import SloganBanner from "../components/SloganBanner";
import ContactUsBanner from "../components/ContactUsBanner";

function Home() {
  return (
    <>
      <Navbar />
      <HeroBanner />
      <SloganBanner />
      <WhyGlamAura />
      <LookLenceBanner />
      <ReviewBanner />
      <ContactUsBanner />
      <Footer />
    </>
  );
}

export default Home;
