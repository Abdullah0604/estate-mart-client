// PropertyDetails.jsx
import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaHeart,
  FaStar,
  FaEnvelope,
  FaCheckCircle,
  FaRegCommentDots,
} from "react-icons/fa";
import { FiClock } from "react-icons/fi";
import { useForm } from "react-hook-form";
import { Dialog } from "@headlessui/react";
import Swal from "sweetalert2";
import { Navigate, useParams } from "react-router";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import Loader from "../../components/Loader/Loader";
import useSaveDataToDB from "../../hooks/useSaveData";
import { confirmAlert, errorAlert, successAlert } from "../alerts/alerts";
import NotFound from "../NotFound/NotFound";

const getDayHourAgo = (dateString) => {
  const postedTime = new Date(dateString);
  const now = new Date();
  const diffMs = now - postedTime;

  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffDays >= 1) {
    return diffDays === 1 ? "Posted 1 day ago" : `Posted ${diffDays} days ago`;
  }

  if (diffHours >= 1) {
    return diffHours === 1
      ? "Posted 1 hour ago"
      : `Posted ${diffHours} hours ago`;
  }

  if (diffMinutes >= 1) {
    return diffMinutes === 1
      ? "Posted 1 minute ago"
      : `Posted ${diffMinutes} minutes ago`;
  }

  return "Posted just now";
};

const PropertyDetails = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { propertyId } = useParams();
  // console.log(propertyId);
  const { mutate: saveReviewInDB, isLoading: reviewLoading } =
    useSaveDataToDB("/reviews");
  const { mutate: saveWishlistInDB, isLoading: wishlistLoading } =
    useSaveDataToDB("/wishlists");

  const { data: property = {}, isPending } = useQuery({
    queryKey: ["property", propertyId],
    enabled: !!propertyId,
    queryFn: async () => {
      const res = await axiosSecure.get(`/properties/${propertyId}`);
      return res.data;
    },
  });

  const {
    data: reviews = [],
    refetch: refetchReviews,
    isPending: reviewPending,
  } = useQuery({
    queryKey: ["reviews", propertyId],
    enabled: !!propertyId,
    queryFn: async () => {
      const res = await axiosSecure.get(`/reviews/property/${propertyId}`);
      return res.data;
    },
  });
  // console.log(property);
  // console.log(reviews);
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

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // console.log(property);

  const onSubmit = async (data) => {
    const result = await confirmAlert(
      "Do you want to submit this review?",
      "Yes, submit"
    );

    if (!result.isConfirmed) return; // user canceled
    const reviewData = {
      propertyId: propertyId, // reference to property
      propertyTitle: title,
      agentName: agentName,
      userEmail: user.email,
      userName: user.displayName,
      userImage: user.photoURL, // optional
      reviewText: data.review,
      reviewTime: new Date().toISOString(),
    };

    // save review in database
    saveReviewInDB(reviewData, {
      onSuccess: () => {
        successAlert("Success!", "Your review has been submitted.");

        setIsOpen(false);
        reset();
        refetchReviews();
      },
      onError: (error) => {
        errorAlert(
          "Error!",
          "Failed to submit your review. Please try again later."
        );

        // console.error("Review submission error:", error);
      },
    });
  };

  const handleWishlist = async () => {
    const userRes = await axiosSecure.get(`/user`);
    if (userRes.data.role !== "user")
      return errorAlert(
        "Ooops!!",
        `Sorry You are ${userRes.data.role}. You can't buy property`
      );
    const wishlistInfo = {
      propertyId: property?._id,
      title,
      property_image,
      location,
      priceMin,
      priceMax,
      status,
      agentName,
      agentEmail,
      agent_image,
      userName: user?.displayName,
      userEmail: user?.email,
      userImage: user?.photoURL,
      addedAt: new Date().toISOString(),
    };
    const res = await confirmAlert(
      "Do you want to wishlist this property?",
      "Yes"
    );
    if (!res.isConfirmed) return;

    saveWishlistInDB(wishlistInfo, {
      onSuccess: (data) => {
        if (data?.insertedId) {
          // Property successfully wishlisted
          successAlert("Wishlisted!", "Property added to your wishlist.");
        } else {
          errorAlert("Failed!", data?.message || "Something went wrong.");
        }
      },
      onError: (err) => {
        // Specific error when property already exists in wishlist
        if (err.response?.status === 409) {
          errorAlert(
            "Already Added!",
            "This property is already in your wishlist."
          );
        } else {
          // Fallback for other server/client/network errors
          errorAlert("Error!", "Failed to save property to wishlist.");
          console.error("Wishlist Error:", err);
        }
      },
    });

    // console.log(wishlistInfo);
  };

  if (isPending) return <Loader />;
  if (propertyId != property._id) return <NotFound />;
  if (reviewPending) return <Loader />;
  if (reviewLoading) return <Loader />;
  if (wishlistLoading) return <Loader />;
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
              ${priceMin} - ${priceMax}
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
            <button
              onClick={handleWishlist}
              className="flex items-center gap-2 bg-white border border-[#077F46] text-[#077F46] px-4 py-2 rounded-lg hover:bg-[#077F46]/10 transition text-sm"
            >
              <FaHeart /> Wishlist
            </button>
            <button
              onClick={() => setIsOpen(true)}
              className="flex items-center gap-2 bg-[#077F46] text-white px-4 py-2 rounded-lg hover:bg-[#066e3e] transition text-sm"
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

        {reviews.length > 0 ? (
          <div className="space-y-4">
            {reviews.map((review, i) => (
              <div
                key={i}
                className="bg-white p-4 py-7 rounded-lg shadow flex items-start gap-4"
              >
                <img
                  src={review.userImage}
                  alt={review.userName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-sm font-semibold text-gray-800">
                    {review.userName}
                  </h4>
                  <p className="text-gray-600 text-sm">{review.reviewText}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 bg-yellow-50 border border-yellow-300 text-yellow-800 px-4 py-16 rounded-lg shadow-sm">
            <FaRegCommentDots size={32} className="mt-1" />
            <p className="text-sm max-w-[500px] mx-auto text-center">
              No reviews have been submitted yet. If you liked the property,
              please consider leaving a review!
            </p>
          </div>
        )}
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

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <input
                type="text"
                readOnly
                value={user?.displayName || "User Name"}
                className="w-full border px-3 py-2 rounded-lg text-gray-600"
              />
              <input
                type="email"
                readOnly
                value={user?.email || "user@example.com"}
                className="w-full border px-3 py-2 rounded-lg text-gray-600"
              />
              <textarea
                {...register("review", { required: "Review is required" })}
                placeholder="Write your review..."
                className={`w-full h-24 border px-3 py-2 rounded-lg resize-none ${
                  errors.review ? "border-red-500" : ""
                }`}
              />
              {errors.review && (
                <p className="text-red-500 text-sm">{errors.review.message}</p>
              )}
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
