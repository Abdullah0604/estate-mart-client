import property01 from "../../../assets/house/property-14.jpg";
import property15 from "../../../assets/house/property-15.jpg";
import property16 from "../../../assets/house/property-16.jpg";
import property17 from "../../../assets/house/property-17.jpg";
import property18 from "../../../assets/house/property-18.jpg";
import PropertyCard from "./PropertyCard";
// Fake Advertisement Data
const ads = [
  {
    id: 1,
    title: "Luxury Villa in Gulshan",
    location: "Gulshan, Dhaka",
    price: "$500,000",
    image: property01,
  },
  {
    id: 2,
    title: "Modern Apartment in Banani",
    location: "Banani, Dhaka",
    price: "$300,000",
    image: property15,
  },
  {
    id: 3,
    title: "Commercial Space in Uttara",
    location: "Uttara, Dhaka",
    price: "$800,000",
    image: property16,
  },
  {
    id: 4,
    title: "Cottage House in Dhanmondi",
    location: "Dhanmondi, Dhaka",
    price: "$250,000",
    image: property17,
  },
  {
    id: 5,
    title: "Penthouse in Bashundhara",
    location: "Bashundhara, Dhaka",
    price: "$1,000,000",
    image: property18,
  },
  {
    id: 5,
    title: "Penthouse in Bashundhara",
    location: "Bashundhara, Dhaka",
    price: "$1,000,000",
    image: property18,
  },
];

const AdvertisementSection = () => {
  return (
    <section className=" py-16 px-4 md:px-12 lg:px-24">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-center">
          Advertisement Properties
        </h2>
        <p className="text-center max-w-2xl mx-auto text-gray-600 mb-10 text-lg">
          Browse our verified listings to find top-quality properties in prime
          locations — all handpicked for value and trust.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ads.map((ad) => (
          <PropertyCard key={ad.id} {...ad} />
        ))}
      </div>
    </section>
  );
};

export default AdvertisementSection;
