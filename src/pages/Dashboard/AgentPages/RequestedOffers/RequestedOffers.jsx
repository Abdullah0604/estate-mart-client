import { useQuery } from "@tanstack/react-query";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loader from "../../../../components/Loader/Loader";
import { confirmAlert, errorAlert, successAlert } from "../../../alerts/alerts";

const RequestedOffers = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const {
    data: offeredProperties = [],
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["offered-properties", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/agent/offers`);
      return res.data;
    },
  });

  const handleAccept = async (offerId, propertyId) => {
    const result = await confirmAlert(
      "Do you want to accept this offer? Others will be rejected.",
      "Yes, accept"
    );

    if (!result.isConfirmed) return;

    try {
      const res = await axiosSecure.patch(
        `/offers/${offerId}?status=accepted`,
        {
          propertyId,
        }
      );

      if (res.data.success) {
        successAlert("Offer Accepted", res.data.message);
        refetch();
      } else {
        errorAlert("Failed", res.data.message || "Something went wrong");
      }
    } catch (err) {
      errorAlert(
        "Error",
        err.response?.data?.message || "Failed to accept offer"
      );
      console.error(err);
    }
  };

  const handleReject = async (offerId, propertyId) => {
    const result = await confirmAlert(
      "Are you sure you want to reject this offer?",
      "Yes, reject"
    );

    // console.log(result.isConfirmed);
    if (!result.isConfirmed) return;

    try {
      const res = await axiosSecure.patch(
        `/offers/${offerId}?status=rejected`,
        { propertyId }
      );

      if (res.data.success) {
        successAlert("Offer Rejected", res.data.message);
        refetch();
      } else {
        errorAlert("Failed", res.data.message || "Something went wrong");
      }
    } catch (err) {
      errorAlert(
        "Error",
        err.response?.data?.message || "Failed to reject offer"
      );
      console.error(err);
    }
  };

  if (isPending) return <Loader />;

  return (
    <section className=" md:px-8 lg:px-12 py-10">
      <h2 className="text-3xl font-bold text-[#077F46] mb-6">
        Requested/Offered Properties
      </h2>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="bg-[#E8F5EC] text-[#077F46] uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-4">Property Title</th>
              <th className="px-6 py-4">Location</th>
              <th className="px-6 py-4">Buyer Name</th>
              <th className="px-6 py-4">Buyer Email</th>
              <th className="px-6 py-4">Offered Price</th>
              <th className="px-6 py-4">Status / Actions</th>
            </tr>
          </thead>
          <tbody>
            {offeredProperties.map((offer) => (
              <tr
                key={offer._id}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium">{offer.title}</td>
                <td className="px-6 py-4">{offer.propertyLocation}</td>
                <td className="px-6 py-4">{offer.buyerName}</td>
                <td className="px-6 py-4">{offer.buyerEmail}</td>
                <td className="px-6 py-4 font-semibold text-[#077F46]">
                  {offer.offerAmount} <span className="text-[10px]">(BDT)</span>
                </td>
                <td className="px-6 py-4">
                  {offer.status === "pending" ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          handleAccept(offer._id, offer.propertyId)
                        }
                        className="bg-[#077F46] text-white px-3 py-1 rounded hover:bg-[#066e3e] transition"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() =>
                          handleReject(offer._id, offer.propertyId)
                        }
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span
                      className={`inline-block px-3 py-1 text-sm rounded-full font-medium ${
                        offer.status === "accepted" || offer.status === "bought"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {offer.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
            {offeredProperties.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-6 text-gray-500">
                  No offer data found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default RequestedOffers;
