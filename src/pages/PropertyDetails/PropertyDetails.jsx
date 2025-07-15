// PropertyDetails.jsx
import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaHeart,
  FaStar,
  FaEnvelope,
  FaCheckCircle,
} from "react-icons/fa";
import { FiClock } from "react-icons/fi";

import { Dialog } from "@headlessui/react";
import { toast } from "react-toastify";
import { useParams } from "react-router";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import Loader from "../../components/Loader/Loader";

const getDayHourAgo = (dateString) => {
  const postedTime = new Date(dateString);
  const now = new Date();
  const diffMs = now - postedTime;

  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffDays >= 1) {
    return diffDays === 1 ? "Posted 1 day ago" : `Posted ${diffDays} days ago`;
  }

  if (diffHours >= 1) {
    return diffHours === 1
      ? "Posted 1 hour ago"
      : `Posted ${diffHours} hours ago`;
  }

  return "Posted just now";
};

const PropertyDetails = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { propertyId } = useParams();

  const {
    data: property = [],
    isPending,
    // refetch,
  } = useQuery({
    queryKey: ["all-properties"],
    enabled: !!user?.email, // Wait until email is available
    queryFn: async () => {
      const res = await axiosSecure.get(`/properties/${propertyId}`);
      return res.data;
    },
  });
  const {
    title,
    description,
    location,
    priceMin,
    priceMax,
    agentName,
    agentEmail,
    status,
    createdAt,
    property_image,
    agent_image,
  } = property;

  console.log(property);

  if (isPending) return <Loader />;
  return (
    <section className="px-4 md:px-12 lg:px-24 py-12 pt-32">
      {/* Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
        {/* Left: Image */}
        <div>
          <img
            src={property_image}
            alt={title}
            className="w-full max-h-[450px] object-cover rounded-lg"
          />
        </div>

        {/* Right: Agent + Info */}
        <div className="space-y-4">
          {/* Agent Info */}
          <p className="font-medium">Agent Info:</p>
          <div className="border border-gray-200 py-7 px-4 rounded-lg flex items-center gap-4 bg-white shadow">
            <img
              src={agent_image}
              alt={agentName}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h4 className="text-lg font-semibold text-gray-800">
                {agentName}
              </h4>
              <p className="text-sm text-gray-600 flex items-center gap-2">
                <FaEnvelope /> {agentEmail}
              </p>
            </div>
          </div>

          {/* Property Info */}
          <p className="text-gray-600 text-xs flex items-center gap-1">
            <FiClock className="text-gray-500" />
            {getDayHourAgo(createdAt)}
          </p>

          <div className="flex items-center justify-between">
            <p className="text-2xl font-bold text-[#077F46]">
              {priceMin} - {priceMax}(BDT)
            </p>
            <p
              className={`text-xs font-medium inline-flex items-center gap-1 px-2 py-1 rounded-full mb-3  bg-green-100 text-green-700              
              `}
            >
              <FaCheckCircle /> {status}
            </p>
          </div>

          <p className="text-gray-600 flex items-center gap-2 text-sm">
            <FaMapMarkerAlt /> {location}
          </p>

          <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>

          <p className="text-gray-700 leading-relaxed text-sm ">
            {description}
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
        {/* <div className="space-y-4">
          {reviews.map((review, i) => (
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
        </div> */}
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
