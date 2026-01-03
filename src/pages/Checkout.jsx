import { useCart } from "../context/CartContext";
import { initiatePayment } from "../api/order.api";

const Checkout = () => {
  const { total } = useCart();

  const handleCheckout = async () => {
    const res = await initiatePayment(total);
    alert("Redirecting to SSLCommerz (Mock)");
    window.location.href = res.payment_url;
  };

  return (
    <div className="p-5">
      <h2>Total Payable: ${total}</h2>
      <button onClick={handleCheckout}>
        Pay with SSLCommerz
      </button>
    </div>
  );
};

export default Checkout;
