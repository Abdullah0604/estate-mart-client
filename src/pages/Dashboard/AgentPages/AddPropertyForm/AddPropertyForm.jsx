import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import FormInput from "./FormInput";

const AddPropertyForm = ({ agentName, agentEmail }) => {
  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    toast.success("Property submitted (fake submit for now)");
  };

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
          />

          {/* Property Location */}
          <FormInput
            label="Property Location"
            name="location"
            register={register}
            required
            error={errors.location}
          />

          {/* Description */}
          <div className="">
            <label className="font-medium text-gray-800">Description</label>
            <textarea
              {...register("description", {
                required: "Description is required",
              })}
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
            defaultValue={agentName}
          />

          {/* Agent Email */}
          <FormInput
            label="Agent Email"
            name="agentEmail"
            register={register}
            readOnly
            defaultValue={agentEmail}
          />

          {/* Price Range */}
          <FormInput
            label="Price Range (Min)"
            name="priceMin"
            type="number"
            register={register}
            required
            error={errors.priceMin}
          />

          <FormInput
            label="Price Range (Max)"
            name="priceMax"
            type="number"
            register={register}
            required
            error={errors.priceMax}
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
