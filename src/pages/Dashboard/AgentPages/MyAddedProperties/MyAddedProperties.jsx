import { useQuery } from "@tanstack/react-query";
import AddedPropertyCard from "./AddedPropertyCard";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loader from "../../../../components/Loader/Loader";
import Swal from "sweetalert2";
import { errorAlert, successAlert } from "../../../alerts/alerts";
// const fakeAddedProperties = [
//   {
//     image: "https://via.placeholder.com/400x300",
//     title: "Modern Apartment",
//     location: "Gulshan, Dhaka",
//     agentName: "John Doe",
//     agentImage: "https://i.pravatar.cc/100?img=11",
//     status: "pending", // 'verified' | 'rejected'
//     priceRange: "$100k - $150k",
//     minPrice: 100000,
//     maxPrice: 150000,
//   },
//   {
//     image: "https://via.placeholder.com/400x300",
//     title: "Modern Apartment",
//     location: "Gulshan, Dhaka",
//     agentName: "John Doe",
//     agentImage: "https://i.pravatar.cc/100?img=11",
//     status: "pending", // 'verified' | 'rejected'
//     priceRange: "$100k - $150k",
//     minPrice: 100000,
//     maxPrice: 150000,
//   },
//   {
//     image: "https://via.placeholder.com/400x300",
//     title: "Modern Apartment",
//     location: "Gulshan, Dhaka",
//     agentName: "John Doe",
//     agentImage: "https://i.pravatar.cc/100?img=11",
//     status: "pending", // 'verified' | 'rejected'
//     priceRange: "$100k - $150k",
//     minPrice: 100000,
//     maxPrice: 150000,
//   },
//   {
//     image: "https://via.placeholder.com/400x300",
//     title: "Modern Apartment",
//     location: "Gulshan, Dhaka",
//     agentName: "John Doe",
//     agentImage: "https://i.pravatar.cc/100?img=11",
//     status: "pending", // 'verified' | 'rejected'
//     priceRange: "$100k - $150k",
//     minPrice: 100000,
//     maxPrice: 150000,
//   },
//   {
//     image: "https://via.placeholder.com/400x300",
//     title: "Modern Apartment",
//     location: "Gulshan, Dhaka",
//     agentName: "John Doe",
//     agentImage: "https://i.pravatar.cc/100?img=11",
//     status: "pending", // 'verified' | 'rejected'
//     priceRange: "$100k - $150k",
//     minPrice: 100000,
//     maxPrice: 150000,
//   },
//   // add more fake objects
// ];

const MyAddedProperties = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const {
    data: addedProperties = [],
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["added-properties", user?.email],
    enabled: !!user?.email, // Wait until email is available
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/agent/properties?email=${user.email}`
      );
      return res.data;
    },
  });

  const handleDelete = async (id) => {
    try {
      const confirmRes = await Swal.fire({
        title: "Are you sure?",
        text: "This property will be permanently deleted!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "Cancel",
      });

      if (!confirmRes.isConfirmed) return;

      const res = await axiosSecure.delete(`/properties/${id}`);

      if (res.data?.deletedCount > 0) {
        successAlert("Deleted!", "Property has been deleted successfully.");

        refetch(); // to refresh the property list
      } else {
        errorAlert("No Action Taken", "The property could not be deleted.");
      }
    } catch (error) {
      console.error("Delete Error:", error);
      errorAlert("Error!", "Something went wrong while deleting the property.");
    }
  };
  if (isPending) return <Loader />;
  return (
    <section className=" md:px-8 lg:px-6 py-10">
      <h2 className="text-3xl font-bold text-[#077F46] mb-6">
        My Added Properties
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {addedProperties.map((property, idx) => (
          <AddedPropertyCard
            key={idx}
            property={property}
            handleDelete={handleDelete}
          />
        ))}
      </div>
    </section>
  );
};

export default MyAddedProperties;
