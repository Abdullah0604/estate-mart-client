import { useForm } from "react-hook-form";
import { useNavigate, useLocation } from "react-router";
import Swal from "sweetalert2";
import useAuth from "../../../../hooks/useAuth";
import { errorAlert, successAlert } from "../../../alerts/alerts";
import useSaveDataToDB from "../../../../hooks/useSaveData";
import Loader from "../../../../components/Loader/Loader";

const MakeOfferForm = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { mutate: saveOfferDataInDB, isLoading } = useSaveDataToDB("/offers");
  // Assuming property info is passed via location.state
  const {
    propertyId,
    title,
    location: propertyLocation,
    property_image,
    agentName,
    agentEmail,
    priceMin,
    priceMax,
    userName,
    userEmail,
  } = location.state || {};

  // console.log(location.state);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    if (
      Number(data.offerAmount) < priceMin ||
      Number(data.offerAmount) > priceMax
    ) {
      return errorAlert(
        "Invalid Offer",
        `Offer must be between BDT ${priceMin} and ${priceMax}`
      );
    }

    const offerData = {
      propertyId,
      title,
      propertyLocation,
      property_image,
      agentName,
      agentEmail,
      buyerEmail: userEmail,
      buyerName: userName,
      offerAmount: Number(data.offerAmount),
      buyingDate: data.buyingDate,
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    // save offer data in database
    saveOfferDataInDB(offerData, {
      onSuccess: (res) => {
        if (res?.insertedId) {
          successAlert(
            "Offer Submitted!",
            "Your offer has been submitted successfully."
          );
          navigate("/user-dashboard/wishlist"); // or any route
        } else {
          errorAlert(
            "Failed!",
            "Something went wrong while submitting the offer."
          );
        }
      },
      onError: (err) => {
        if (err.response?.status === 409) {
          errorAlert(
            "Already Offered!",
            "You have already made an offer for this property."
          );
        } else {
          console.error("Offer Error:", err);
          errorAlert("Error!", "Something went wrong. Please try again later.");
        }
      },
    });

    // console.log("Submitting Offer:", offerData);
  };

  if (isLoading) return <Loader />;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow mt-16">
      <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
        Make an Offer
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          type="text"
          value={title}
          readOnly
          className="w-full border px-4 py-2 rounded-md bg-gray-100"
        />
        <input
          type="text"
          value={propertyLocation}
          readOnly
          className="w-full border px-4 py-2 rounded-md bg-gray-100"
        />
        <input
          type="text"
          value={agentName}
          readOnly
          className="w-full border px-4 py-2 rounded-md bg-gray-100"
        />
        <input
          type="text"
          value={user?.email}
          readOnly
          className="w-full border px-4 py-2 rounded-md bg-gray-100"
        />
        <input
          type="text"
          value={user?.displayName}
          readOnly
          className="w-full border px-4 py-2 rounded-md bg-gray-100"
        />
        <input
          type="number"
          placeholder={`Enter offer amount (BDT ${priceMin} - ${priceMax})`}
          {...register("offerAmount", { required: true })}
          className="w-full border px-4 py-2 rounded-md"
        />
        {errors.offerAmount && (
          <p className="text-red-500 text-sm">Offer amount is required</p>
        )}
        <input
          type="date"
          {...register("buyingDate", { required: true })}
          className="w-full border px-4 py-2 rounded-md"
        />
        {errors.buyingDate && (
          <p className="text-red-500 text-sm">Buying date is required</p>
        )}
        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition w-full"
        >
          Submit Offer
        </button>
      </form>
    </div>
  );
};

export default MakeOfferForm;
