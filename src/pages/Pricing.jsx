import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

const Pricing = () => {
  const navigate = useNavigate();

  const handleUpgrade = async () => {
    try {
      const res = await axios.post("/payment/create-order");

      const { orderId, amount, key } = res.data;

      const options = {
        key,
        amount,
        currency: "INR",
        name: "Electric CRM",
        description: "Upgrade to Pro Plan",
        order_id: orderId,
        handler: async function (response) {
          await axios.post("/payment/verify", response);
          alert("✅ Payment Successful!");
          navigate("/");
        },
        theme: {
          color: "#2563EB",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error(error);
      alert("Payment failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6 py-12">
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-8">

        {/* FREE PLAN */}
        <div className="bg-white p-8 rounded-2xl shadow-md border">
          <h2 className="text-2xl font-bold mb-4">Free Plan</h2>
          <p className="text-gray-500 mb-6">Perfect for small businesses</p>

          <h3 className="text-4xl font-bold mb-6">
            ₹0 <span className="text-lg text-gray-500">/month</span>
          </h3>

          <ul className="space-y-3 mb-8 text-gray-600">
            <li>✔ 5 Google Searches / day</li>
            <li>✔ Basic CRM Features</li>
            <li>✔ Limited Saved Leads</li>
            <li>❌ No Priority Support</li>
          </ul>

          <button
            disabled
            className="w-full bg-gray-300 text-gray-700 py-3 rounded-xl cursor-not-allowed"
          >
            Current Plan
          </button>
        </div>

        {/* PRO PLAN */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border-2 border-blue-600 relative">
          <span className="absolute top-4 right-4 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
            Most Popular
          </span>

          <h2 className="text-2xl font-bold mb-4">Pro Plan</h2>
          <p className="text-gray-500 mb-6">For growing businesses</p>

          <h3 className="text-4xl font-bold mb-6">
            ₹499 <span className="text-lg text-gray-500">/month</span>
          </h3>

          <ul className="space-y-3 mb-8 text-gray-600">
            <li>✔ Unlimited Google Searches</li>
            <li>✔ Full CRM Features</li>
            <li>✔ Unlimited Saved Leads</li>
            <li>✔ Priority Support</li>
          </ul>

          <button
            onClick={handleUpgrade}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition"
          >
            Upgrade to Pro 🚀
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
