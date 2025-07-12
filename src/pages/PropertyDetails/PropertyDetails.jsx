// PropertyDetails.jsx
import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaDollarSign,
  FaCheckCircle,
  FaHeart,
  FaStar,
  FaEnvelope,
} from "react-icons/fa";
import { Dialog } from "@headlessui/react";
import { toast } from "react-toastify";
import image from "../../assets/house/property-01.jpg";

const PropertyDetails = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Fake property and agent data (replace with real data later)
  const property = {
    id: "1",
    image: "https://via.placeholder.com/800x600",
    location: "Gulshan, Dhaka",
    price: "$150,000",
    verified: true,
    title: "Luxury Family Apartment",
    description:
      "A modern and spacious 3-bedroom apartment located in the heart of Gulshan with easy access to all amenities and public transport.",
    agent: {
      name: "John Doe",
      email: "john.doe@example.com",
      image: "https://via.placeholder.com/100",
    },
    reviews: [
      {
        name: "Alice Smith",
        image: "https://via.placeholder.com/40",
        comment: "Great property and easy buying process! Highly recommend.",
      },
      {
        name: "Bob Johnson",
        image: "https://via.placeholder.com/40",
        comment:
          "Agent was super helpful, the apartment matched the listing exactly.",
      },
    ],
  };

  return (
    <section className="px-4 md:px-12 lg:px-24 py-12 pt-32">
      {/* Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
        {/* Left: Image */}
        <div>
          <img
            src={image}
            alt={property.title}
            className="w-full max-h-[450px] object-cover rounded-lg"
          />
        </div>

        {/* Right: Agent + Info */}
        <div className="space-y-4">
          {/* Agent Info */}
          <div className="border border-gray-200 py-7 px-4 rounded-lg flex items-center gap-4 bg-white shadow">
            <img
              src={property.agent.image}
              alt={property.agent.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h4 className="text-lg font-semibold text-gray-800">
                {property.agent.name}
              </h4>
              <p className="text-sm text-gray-600 flex items-center gap-2">
                <FaEnvelope /> {property.agent.email}
              </p>
            </div>
          </div>

          {/* Property Info */}
          <div className="flex items-center justify-between">
            <p className="text-2xl font-bold text-[#077F46]">
              {property.price}
            </p>
            <span
              className={`text-sm px-3 py-1 rounded-full font-medium ${
                property.verified
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {property.verified ? "Verified" : "Pending"}
            </span>
          </div>

          <p className="text-gray-600 flex items-center gap-2">
            <FaMapMarkerAlt /> {property.location}
          </p>

          <h2 className="text-2xl font-semibold text-gray-800">
            {property.title}
          </h2>

          <p className="text-gray-700 leading-relaxed">
            {property.description}
          </p>

          <div className="flex items-center justify-between mt-4">
            <button className="flex items-center gap-2 bg-white border border-[#077F46] text-[#077F46] px-4 py-2 rounded-lg hover:bg-[#077F46]/10 transition">
              <FaHeart /> Wishlist
            </button>
            <button
              onClick={() => setIsOpen(true)}
              className="flex items-center gap-2 bg-[#077F46] text-white px-4 py-2 rounded-lg hover:bg-[#066e3e] transition"
            >
              <FaStar /> Add Review
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section: Reviews */}
      <div className="mt-10">
        <h3 className="text-2xl font-semibold text-gray-800 mb-6">
          User Reviews
        </h3>
        <div className="space-y-4">
          {property.reviews.map((review, i) => (
            <div
              key={i}
              className="bg-white p-4 py-7 rounded-lg shadow flex items-start gap-4"
            >
              <img
                src={review.image}
                alt={review.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="text-sm font-semibold text-gray-800">
                  {review.name}
                </h4>
                <p className="text-gray-600 text-sm">{review.comment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Modal */}
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white rounded-xl p-6 w-full max-w-md">
            <Dialog.Title className="text-lg font-semibold mb-4 text-gray-800">
              Add Your Review
            </Dialog.Title>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("Review submitted successfully!");
                setIsOpen(false);
              }}
              className="space-y-4"
            >
              <input
                type="text"
                readOnly
                value="Alice Smith"
                className="w-full border px-3 py-2 rounded-lg text-gray-600"
              />
              <input
                type="email"
                readOnly
                value="alice@example.com"
                className="w-full border px-3 py-2 rounded-lg text-gray-600"
              />
              <textarea
                required
                placeholder="Write your review..."
                className="w-full h-24 border px-3 py-2 rounded-lg resize-none"
              ></textarea>
              <div className="text-right">
                <button
                  type="submit"
                  className="bg-[#077F46] text-white px-4 py-2 rounded-lg hover:bg-[#066e3e] transition"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </Dialog.Panel>
        </div>
      </Dialog>
    </section>
  );
};

export default PropertyDetails;
