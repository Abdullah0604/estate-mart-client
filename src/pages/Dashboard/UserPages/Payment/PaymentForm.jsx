import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router";

import Swal from "sweetalert2";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import useAuth from "../../../../hooks/useAuth";
import Loader from "../../../../components/Loader/Loader";
import { errorAlert } from "../../../alerts/alerts";
import NotFound from "../../../NotFound/NotFound";

function PaymentForm() {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const { offeredPropertyId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  console.log(offeredPropertyId);

  const {
    data: offeredProperty,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["offered-property", offeredPropertyId],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/offered-property/${offeredPropertyId}`
      );
      return res.data;
    },
  });
  if (isPending) return <Loader />;

  // ✅ Handle if ID is invalid (backend returns 404 or bad structure)
  if (
    isError ||
    !offeredProperty ||
    offeredProperty._id !== offeredPropertyId
  ) {
    return <NotFound />;
  }
  console.log(offeredProperty);

  const amountInCents = offeredProperty.offerAmount * 100;
  console.log(amountInCents);

  const handleSubmit = async (event) => {
    // Block native form submission.
    event.preventDefault();

    try {
      if (!stripe || !elements) {
        // Stripe.js has not loaded yet. Make sure to disable
        // form submission until Stripe.js has loaded.
        return;
      }

      const card = elements.getElement(CardElement);

      if (!card) {
        return;
      }

      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: "card",
        card,
      });

      if (error) {
        return errorAlert("[error]", error.message);
      } else {
        console.log("[PaymentMethod]", paymentMethod);
      }

      //step 2: payment intend
      const res = await axiosSecure.post("/create-payment-intent", {
        amountInCents,
        offeredPropertyId,
      });

      const clientSecret = res.data.clientSecret;
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            name: user.displayName,
            email: user.email,
          },
        },
      });

      if (result.error) {
        return errorAlert("Error!", result.error.message);
      } else {
        if (result.paymentIntent.status === "succeeded") {
          console.log("Payment Succeeded!!");

          try {
            const paymentRes = await axiosSecure.patch(
              `/offered-property/${offeredPropertyId}/buy`,
              {
                transactionId: result.paymentIntent.id, // ensure you send the Stripe transaction ID
                paid_date: new Date().toISOString(),
              }
            );

            if (paymentRes.data?.success) {
              Swal.fire({
                title: "Payment Successful!",
                html: `
                <div style="text-align: left;">
                <p><strong>Transaction ID:</strong> ${result.paymentIntent.id}</p>
                <p><strong>Payment Method:</strong> ${result.paymentIntent.payment_method_types}</p>
                </div>
            `,
                icon: "success",
                confirmButtonText: "Go to Properties Bought",
                confirmButtonColor: "#15803d", // Tailwind's green-700
              }).then(() => {
                navigate("/user-dashboard/properties-bought");
              });
            } else {
              Swal.fire({
                title: "Payment Error!",
                text:
                  paymentRes.data?.message ||
                  "Something went wrong while updating the property.",
                icon: "error",
                confirmButtonText: "Okay",
                confirmButtonColor: "#d33",
              });
            }
          } catch (error) {
            Swal.fire({
              title: "Server Error!",
              text:
                error.response?.data?.message ||
                error.message ||
                "Failed to update property status after payment.",
              icon: "error",
              confirmButtonText: "Okay",
              confirmButtonColor: "#d33",
            });
          }
        }
      }
    } catch (error) {
      errorAlert("Error!", error.response.data.error);
      console.log(error.response.data.error);
    }
    // console.log("res from intent", res);
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg space-y-5"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Payment Details
        </h2>

        <div className="p-4 border rounded-lg bg-gray-50">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "#424770",
                  "::placeholder": {
                    color: "#aab7c4",
                  },
                },
                invalid: {
                  color: "#fa755a",
                },
              },
            }}
          />
        </div>

        <button
          type="submit"
          disabled={!stripe}
          className="w-full py-2 rounded-lg bg-primaryColor text-slate-100 hover:text-black hover:bg-green-300 font-semibold transition duration-200"
        >
          pay ${offeredProperty.offerAmount}
        </button>
      </form>
    </div>
  );
}
export default PaymentForm;
