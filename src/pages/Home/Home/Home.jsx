import AboutSection from "../AboutSection/AboutSection";
import AdvertisementSection from "../Advertisement/AdvertisementSection";
import Banner from "../Banner/BannerSection";
import FAQSection from "../FAQS/FAQS";
import WhyChooseUs from "../WhyChoose/WhyChoose";

function Home() {
  return (
    <div>
      <Banner />
      <AboutSection />
      <AdvertisementSection />
      <WhyChooseUs />
      <FAQSection />
    </div>
  );
}
export default Home;
