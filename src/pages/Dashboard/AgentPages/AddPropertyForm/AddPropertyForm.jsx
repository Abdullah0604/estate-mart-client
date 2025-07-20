import { useForm } from "react-hook-form";
import FormInput from "./FormInput";
import useAuth from "../../../../hooks/useAuth";
import axios from "axios";
// import Swal from "sweetalert2";
import useSaveDataToDB from "../../../../hooks/useSaveData";
import { errorAlert, successAlert } from "../../../alerts/alerts";
import Loader from "../../../../components/Loader/Loader";
import { useState } from "react";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";

const AddPropertyForm = () => {
  const [imageUploading, setImageUploading] = useState(false);
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const { mutate: savePropertyData, isPending } =
    useSaveDataToDB("/properties");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userRes = await axiosSecure.get(`/user?email=${user.email}`);
    if (userRes.data.isFraud)
      return errorAlert(
        "Ooops!!",
        `Sorry You are Fraud Agent. You can't add property`
      );

    setImageUploading(true);
    try {
      const image = data.image[0];
      const imageData = new FormData();
      imageData.append("file", image);
      imageData.append("upload_preset", "first_upload_image_cloudinary");
      imageData.append("cloud_name", import.meta.env.VITE_cloudinary_key);

      const cloudinaryRes = await axios.post(
        `https://api.cloudinary.com/v1_1/${
          import.meta.env.VITE_cloudinary_key
        }/image/upload`,
        imageData
      );
      setImageUploading(false);
      if (!cloudinaryRes?.data?.url) {
        errorAlert(
          "Image Upload Failed",
          "We couldn't upload the image. Please try again."
        );
        return;
      }

      const propertyInfo = {
        title: data.title.trim(),
        description: data.description.trim(),
        location: data.location.trim(),
        priceMin: Number(data.priceMin),
        priceMax: Number(data.priceMax),
        agentName: user.displayName,
        agentEmail: user.email,
        agent_image: user.photoURL,
        property_image: cloudinaryRes.data.url,
        status: "pending",
        createdAt: new Date().toISOString(),
      };

      // save property data in database
      savePropertyData(propertyInfo, {
        onSuccess: (res) => {
          console.log("Property saved:", res);
          successAlert(
            "Property Submitted!",
            "Your property listing has been added successfully and is pending admin verification."
          );
        },
        onError: (error) => {
          console.error("Error saving property:", error);
          errorAlert("Error!", "Failed to submit property. Please try again.");
        },
      });
    } catch (error) {
      console.error("Upload error:", error);
      errorAlert(
        "Something Went Wrong",
        "An unexpected error occurred while submitting your property. Please try again later."
      );
    }
  };

  if (imageUploading) return <Loader />;
  if (isPending) return <Loader />;
  return (
    <section className="py-10 md:px-12 lg:px-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Add Your Property
          </h2>
          <p className="text-gray-500 text-sm md:text-base mt-2">
            Easily submit your property details to reach thousands of potential
            buyers.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white shadow-lg rounded-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Property Title */}
          <FormInput
            label="Property Title"
            name="title"
            register={register}
            required
            error={errors.title}
            placeholder="property title"
          />

          {/* Property Location */}
          <FormInput
            label="Property Location"
            name="location"
            register={register}
            required
            error={errors.location}
            placeholder="Dhanmondi, Dhaka"
          />

          {/* Description */}
          <div className="">
            <label className="font-medium text-gray-800">Description</label>
            <textarea
              {...register("description", {
                required: "Description is required",
              })}
              placeholder="write property description in here"
              className="w-full mt-1 border border-gray-300 px-4 py-2 rounded-md h-[80px] resize-none focus:outline-none focus:ring-2 focus:ring-[#077F46]"
            ></textarea>
            {errors.description && (
              <p className="text-red-500 text-sm">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Property Image */}
          <div>
            <label className="font-medium text-gray-800">Property Image</label>
            <input
              type="file"
              accept="image/*"
              {...register("image", { required: "Image is required" })}
              className="w-full mt-1 border border-gray-300 p-2 rounded-md"
            />
            <small className="text-gray-500">Recommended: landscape size</small>
            {errors.image && (
              <p className="text-red-500 text-sm">{errors.image.message}</p>
            )}
          </div>

          {/* Agent Name */}
          <FormInput
            label="Agent Name"
            name="agentName"
            register={register}
            readOnly
            defaultValue={user?.displayName}
          />

          {/* Agent Email */}
          <FormInput
            label="Agent Email"
            name="agentEmail"
            register={register}
            readOnly
            defaultValue={user?.email}
          />

          {/* Price Range */}
          <FormInput
            label="Min Price (USD)"
            name="priceMin"
            type="number"
            register={register}
            required
            error={errors.priceMin}
            placeholder="Amount must be no more than $999,999.99"
          />

          <FormInput
            label="Max Price  (USD)"
            name="priceMax"
            type="number"
            register={register}
            required
            error={errors.priceMax}
            placeholder="Amount must be no more than $999,999.99"
          />

          {/* Submit Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-[#077F46] text-white font-semibold py-2 rounded-md hover:bg-[#066e3e] transition"
            >
              Add Property
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default AddPropertyForm;
