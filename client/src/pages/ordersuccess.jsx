import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

function OrderSuccess() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fb",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "15px",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,.1)",
          width: "450px",
        }}
      >
        <FaCheckCircle size={90} color="green" />

        <h1>Order Placed Successfully 🎉</h1>

        <p>
          Thank you for shopping with NovaCart.
          <br />
          Your order has been placed successfully.
        </p>

        <Link to="/home">
          <button
            style={{
              marginTop: "20px",
              padding: "12px 25px",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Continue Shopping
          </button>
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccess;