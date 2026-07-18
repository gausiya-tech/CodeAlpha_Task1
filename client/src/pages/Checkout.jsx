import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {
  FaCcVisa,
  FaCcMastercard,
  FaMoneyBillWave,
} from "react-icons/fa";

import {
  SiGooglepay,
  SiPhonepe,
  SiPaytm,
} from "react-icons/si";
function Checkout() {
  const [payment, setPayment] = useState("");
  const [upiApp, setUpiApp] = useState("");
  const navigate = useNavigate();

  const placeOrder = () => {
    if (!payment) {
      alert("Please select a payment method");
      return;
    }
    if (payment === "UPI" && !upiApp) {
  toast.error("Please select Google Pay, PhonePe or Paytm");
  return;
}

   toast.success("🎉 Order Placed Successfully!");
   
setTimeout(() => {
  navigate("/order-success");
}, 2000);
  };
 return (
  <div
    style={{
      maxWidth: "600px",
      margin: "40px auto",
      padding: "30px",
      boxShadow: "0 0 10px rgba(0,0,0,0.2)",
      borderRadius: "10px",
    }}
  >
    <h1>Checkout</h1>

  <h2>Select Payment Method</h2>

<div className="payment-option">

<label>

<input
type="radio"
value="COD"
checked={payment==="COD"}
onChange={(e)=>setPayment(e.target.value)}
/>

<FaMoneyBillWave size={28} color="green"/>

Cash on Delivery 🚚

</label>

</div>

<div className="payment-option">

<label>

<input
type="radio"
value="UPI"
checked={payment==="UPI"}
onChange={(e)=>setPayment(e.target.value)}
/>

📱 UPI

</label>

</div>

{payment==="UPI" && (

<div className="upi-box">

<button onClick={() => setUpiApp("Google Pay")}>
  <SiGooglepay size={30} /> Google Pay
</button>

<button onClick={() => setUpiApp("PhonePe")}>
  <SiPhonepe size={30} /> PhonePe
</button>

<button onClick={() => setUpiApp("Paytm")}>
  <SiPaytm size={30} /> Paytm
</button>
</div>

)}

<div className="payment-option">

<label>

<input
type="radio"
value="CARD"
checked={payment==="CARD"}
onChange={(e)=>setPayment(e.target.value)}
/>

💳 Debit / Credit Card

</label>

</div>

{payment==="CARD" && (

<div className="card-box">

<input
placeholder="Card Number"
/>

<input
placeholder="Card Holder Name"
/>

<div className="card-row">

<input
placeholder="MM/YY"
/>

<input
placeholder="CVV"
/>

</div>

<div className="cards">

<FaCcVisa size={45}/>

<FaCcMastercard size={45}/>

</div>

</div>

)}
<hr />

<div
  style={{
    marginTop: "25px",
    padding: "20px",
    borderRadius: "10px",
    background: "#f8f9fa",
  }}
>
  <h2>Order Summary</h2>

  <p style={{ display: "flex", justifyContent: "space-between" }}>
    <span>Subtotal</span>
    <span>₹2499</span>
  </p>

  <p style={{ display: "flex", justifyContent: "space-between" }}>
    <span>Delivery</span>
    <span style={{ color: "green" }}>FREE</span>
  </p>

  <p style={{ display: "flex", justifyContent: "space-between" }}>
    <span>Discount</span>
    <span style={{ color: "green" }}>-₹300</span>
  </p>

  <hr />

  <h3 style={{ display: "flex", justifyContent: "space-between" }}>
    <span>Total</span>
    <span>₹2199</span>
  </h3>
</div>

<br />

    <button
      className="cart-btn"
      onClick={placeOrder}
    >
      Place Order
    </button>

  </div>
);
}
export default Checkout;