import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function PaymentCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const reference = searchParams.get("reference");

    if (!reference) {
      setStatus("failed");
      return;
    }

    // Verify with backend
    axios
      .get(`http://localhost:4000/api/order/verify/${reference}`)
      .then((res) => {
        if (res.data.success) {
          setStatus("success");
          toast.success("Payment successful");

          // Optional: clear frontend cart if you’re storing it locally
        } else {
          setStatus("failed");
          toast.error("Payment failed");
        }
      })
      .catch(() => {
        setStatus("failed");
        toast.error("Verification error");
      });
  }, [searchParams]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      {status === "loading" && <p>Verifying payment...</p>}

      {status === "success" && (
        <>
          <h1 className="text-2xl font-bold mb-3">Payment Successful</h1>
          <p>Your order has been placed successfully.</p>
          <button
            onClick={() => navigate("/orders")}
            className="mt-6 bg-black text-white px-6 py-3 cursor-pointer rounded-b-lg active:bg-gray-700"
          >
            Check your Orders
          </button>
        </>
      )}

      {status === "failed" && (
        <>
          <h1 className="text-2xl font-bold mb-3">Payment Failed </h1>
          <p>Something went wrong or you cancelled the payment.</p>
          <button
            onClick={() => navigate("/cart")}
            className="mt-6 bg-black text-white px-6 py-3 cursor-pointer rounded-b-lg active:bg-gray-700"
          >
            Back to Cart
          </button>
        </>
      )}
    </div>
  );
}

export default PaymentCallback;
