import Loader from "../../../../components/Loader/Loader";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import { errorAlert, successAlert } from "../../../alerts/alerts";
import Swal from "sweetalert2";

const ManageProperties = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const {
    data: allProperties = [],
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["admin-all-agent-properties"],
    enabled: !!user?.email, // Wait until email is available
    queryFn: async () => {
      const res = await axiosSecure.get(`/admin/properties`);
      return res.data;
    },
  });
  const handleVerify = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to verify this property?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#16a34a", // green
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Verify!",
    });

    if (!confirm.isConfirmed) return;

    try {
      const result = await axiosSecure.patch(
        `/admin/properties/${id}?status=verified`
      );

      if (result.data?.modifiedCount > 0) {
        successAlert("Verified!", "Property has been successfully verified.");
        refetch();
      } else {
        errorAlert("No Changes!", "This property might already be verified.");
      }
    } catch (error) {
      console.error("Verify Error:", error);
      errorAlert("Error!", "Failed to verify property.");
    }
  };

  const handleReject = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to reject this property?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Reject!",
    });

    if (!confirm.isConfirmed) return;

    try {
      const result = await axiosSecure.patch(
        `/admin/properties/${id}?status=rejected`
      );

      if (result.data?.modifiedCount > 0) {
        successAlert("Rejected!", "Property has been rejected successfully.");
        refetch();
      } else {
        errorAlert("No Changes!", "This property might already be rejected.");
      }
    } catch (error) {
      console.error("Reject Error:", error);
      errorAlert("Error!", "Failed to reject property.");
    }
  };

  if (isPending) return <Loader />;
  return (
    <section className="  xl:px-12 py-10">
      <h2 className="text-3xl font-bold text-[#077F46] mb-6 text-center">
        Manage Properties
      </h2>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="bg-[#E8F5EC] text-[#077F46] uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Location</th>
              <th className="px-6 py-4">Agent Name</th>
              <th className="px-6 py-4">Agent Email</th>
              <th className="px-6 py-4">Price Range</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {allProperties.map((property) => (
              <tr
                key={property._id}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium">{property.title}</td>
                <td className="px-6 py-4">{property.location}</td>
                <td className="px-6 py-4">{property.agentName}</td>
                <td className="px-6 py-4">{property.agentEmail}</td>
                <td className="px-6 py-4">
                  ৳{property.priceMin} - ৳{property.priceMax}
                </td>
                <td className="px-6 py-4">
                  {property.status === "pending" ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleVerify(property._id)}
                        className="bg-[#077F46] text-white px-3 py-1 rounded hover:bg-[#066e3e] transition"
                      >
                        Verify
                      </button>
                      <button
                        onClick={() => handleReject(property._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span
                      className={`inline-block px-3 py-1 text-sm rounded-full font-medium ${
                        property.status === "verified"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {property.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
            {allProperties.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-6 text-gray-500">
                  No property data available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ManageProperties;
