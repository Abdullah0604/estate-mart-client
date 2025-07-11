import ReviewCard from "./ReviewCard";

// Sample review data
const reviews = [
  {
    name: "Rafiq Hasan",
    image: "https://i.pravatar.cc/150?img=11",
    review:
      "Amazing service and the property was exactly as listed! Highly recommended.",
    property: "Gulshan Luxury Apartment",
  },
  {
    name: "Tahmina Akter",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "The agent was helpful throughout and made the process stress-free.",
    property: "Banani Commercial Plot",
  },
  {
    name: "Sajid Rahman",
    image: "https://i.pravatar.cc/150?img=45",
    review:
      "Great experience from start to finish. Would definitely buy again!",
    property: "Dhanmondi Duplex House",
  },
];

const LatestReviews = () => (
  <section className="py-16 px-4 md:px-12 lg:px-24">
    <h2 className="text-3xl md:text-4xl font-bold text-[#077F46] mb-4 text-center">
      What Our Clients Say
    </h2>
    <p className="text-center max-w-xl mx-auto text-gray-600 mb-10 text-base">
      Hear from our most recent buyers who found their dream homes and
      investment opportunities.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {reviews.map((review, index) => (
        <ReviewCard key={index} {...review} />
      ))}
    </div>
  </section>
);

export default LatestReviews;
