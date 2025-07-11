import AboutSection from "../AboutSection/AboutSection";
import Banner from "../Banner/BannerSection";
import FAQSection from "../FAQS/FAQS";
import WhyChooseUs from "../WhyChoose/WhyChoose";

function Home() {
  return (
    <div>
      <Banner />
      <AboutSection />
      <WhyChooseUs />
      <FAQSection />
    </div>
  );
}
export default Home;
