import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import { errorAlert, successAlert } from "../../../alerts/alerts";
import Loader from "../../../../components/Loader/Loader";

const AdvertiseProperties = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const {
    data: verifiedProperties = [],
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["all-properties"],
    enabled: !!user?.email, // Wait until email is available
    queryFn: async () => {
      const res = await axiosSecure.get("/properties/verified");
      return res.data;
    },
  });
  const handleAdvertise = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to advertise this property?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#16a34a", // green
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Advertise!",
    });

    if (!confirm.isConfirmed) return;

    try {
      const result = await axiosSecure.patch(`/admin/advertise-property/${id}`);

      if (result.data?.modifiedCount > 0) {
        successAlert(
          "Advertised!",
          "Property has been successfully advertised."
        );
        refetch();
      } else {
        errorAlert("No Changes!", "This property might already be advertised.");
      }
    } catch (error) {
      console.error("Advertise Error:", error);
      errorAlert("Error!", "Failed to advertise property.");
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
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {verifiedProperties.map((property) => (
              <tr
                key={property._id}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium">{property.title}</td>
                <td className="px-6 py-4">{property.location}</td>
                <td className="px-6 py-4">{property.agentName}</td>
                <td className="px-6 py-4">{property.agentEmail}</td>
                <td className="px-6 py-4">
                  ${property.priceMin} - ${property.priceMax}
                </td>
                <td className="px-6 py-4">
                  {property.isAdvertised ? (
                    <div className="flex gap-2">
                      <span
                        className={`inline-block px-3 py-1 text-sm rounded-full font-medium 
                        
                           bg-green-100 text-green-700
                         
                      `}
                      >
                        advertised
                      </span>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleAdvertise(property._id)}
                      className={`inline-block px-4 py-2 text-sm rounded-md font-medium bg-green-700 text-white                       
                      `}
                    >
                      Advertise
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {verifiedProperties.length === 0 && (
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

export default AdvertiseProperties;
