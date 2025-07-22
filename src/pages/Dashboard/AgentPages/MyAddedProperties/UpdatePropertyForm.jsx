import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import useAuth from "../../../../hooks/useAuth";
import Loader from "../../../../components/Loader/Loader";
import { errorAlert, successAlert } from "../../../alerts/alerts";
import NotFound from "../../../NotFound/NotFound";

const UpdatePropertyForm = () => {
  const { propertyId } = useParams();
  const axiosSecure = useAxiosSecure();
  // const navigate = useNavigate();
  const { user } = useAuth();
  const { register, handleSubmit } = useForm();

  // Fetch existing property

  const {
    data: property = {},
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["property", propertyId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/properties/${propertyId}`);
      return res.data;
    },
    enabled: !!propertyId,
  });

  const onSubmit = async (data) => {
    try {
      const confirmRes = await Swal.fire({
        title: "Are you sure?",
        text: "You are about to update this property. Do you want to proceed?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Yes, update it!",
        cancelButtonText: "Cancel",
      });

      if (!confirmRes.isConfirmed) return;

      const updatedData = {
        title: data.title.trim(),
        location: data.location.trim(),
        description: data.description.trim(),
        property_image: data.property_image,
        priceMin: Number(data.priceMin),
        priceMax: Number(data.priceMax),
      };

      const res = await axiosSecure.put(
        `/properties/${propertyId}`,
        updatedData
      );

      if (res.data?.modifiedCount > 0) {
        successAlert(
          "Updated!",
          "Your property has been updated successfully."
        );
      } else {
        errorAlert("No Changes", "No updates were made to this property.");
      }
    } catch (error) {
      console.error("Update error:", error);
      errorAlert("Error!", "Something went wrong while updating the property.");
    }
  };

  if (isLoading) return <Loader />;
  // console.log(isError);
  if (!property?._id || propertyId !== property._id) return <NotFound />;

  return (
    <div className="max-w-xl mx-auto p-6 my-10 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-6">Update Property</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="font-semibold text-sm">Property Title</label>
          <input
            {...register("title")}
            defaultValue={property.title}
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="font-semibold text-sm">Property Description</label>
          <textarea
            {...register("description")}
            defaultValue={property.description}
            className="outline-2 p-2 rounded-sm outline-gray-300 w-full h-28 text-sm"
            required
          ></textarea>
        </div>

        <div>
          <label className="font-semibold text-sm">Property Location</label>
          <input
            {...register("location")}
            defaultValue={property.location}
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="font-semibold text-sm">Property Image URL</label>
          <input
            {...register("property_image")}
            defaultValue={property.property_image}
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="font-semibold text-sm">Price Minimum</label>
          <input
            type="number"
            {...register("priceMin")}
            defaultValue={property.priceMin}
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="font-semibold text-sm">Price Maximum</label>
          <input
            type="number"
            {...register("priceMax")}
            defaultValue={property.priceMax}
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="font-semibold text-sm">Agent Name</label>
          <input
            value={property.agentName || user?.displayName || ""}
            readOnly
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="font-semibold text-sm">Agent Email</label>
          <input
            value={property.agentEmail || user?.email || ""}
            readOnly
            className="input input-bordered w-full"
          />
        </div>

        <button
          type="submit"
          className="btn bg-primaryColor text-white w-full mt-4"
        >
          Update Property
        </button>
      </form>
    </div>
  );
};

export default UpdatePropertyForm;
