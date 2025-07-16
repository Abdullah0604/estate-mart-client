import { useNavigate } from "react-router";
import WishlistCard from "./WishlistCard";
import { useQuery } from "@tanstack/react-query";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loader from "../../../../components/Loader/Loader";
import { confirmAlert, errorAlert, successAlert } from "../../../alerts/alerts";

const WishlistPage = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const {
    data: wishlists = [],
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["wishlists", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/wishlists?email=${user?.email}`);
      return res.data;
    },
  });
  const handleRemove = async (id) => {
    console.log("Delete wishlist with id:", id);
    const result = await confirmAlert(
      "You won't be able to revert this!",
      "Yes, delete it"
    );

    if (!result.isConfirmed) return; // user canceled
    const res = await axiosSecure.delete(`/wishlists/${id}`);
    console.log(res);
    if (res.data.deletedCount) {
      // Optionally show an error alert or toast here
      successAlert("Deleted!", "Review deleted successfully");
      refetch();
    } else {
      errorAlert("Not Found!", "Review not found or already deleted");
    }
  };

  const handleMakeOffer = (item) => {
    navigate("/user-dashboard/make-offer", {
      state: {
        ...item, // Pass full property data
      },
    });
  };

  if (isPending) return <Loader />;
  return (
    <div className="max-w-6xl mx-auto py-10">
      <h2 className="text-3xl font-bold text-[#077F46] mb-6 text-center">
        Your Wishlist
      </h2>

      <div className="space-y-6">
        {wishlists.length > 0 ? (
          wishlists.map((item) => (
            <WishlistCard
              key={item._id}
              property={item}
              onRemove={() => handleRemove(item._id)}
              onOffer={() => handleMakeOffer(item)}
            />
          ))
        ) : (
          <div className="text-center py-10 text-gray-600">
            <p className="text-lg font-semibold flex items-center justify-center gap-2">
              <span>🤔</span>
              You haven't added any properties to your wishlist yet.
            </p>
            <p className="text-sm mt-2">
              Explore properties and click on "Add to Wishlist" to save your
              favorites!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
