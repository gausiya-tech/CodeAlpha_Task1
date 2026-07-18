import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Address() {
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem("address", JSON.stringify(address));

    navigate("/checkout");
  };

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleSubmit}>
        <h1>Delivery Address</h1>

        <input
          placeholder="Full Name"
          onChange={(e) =>
            setAddress({ ...address, name: e.target.value })
          }
          required
        />

        <input
          placeholder="Phone Number"
          onChange={(e) =>
            setAddress({ ...address, phone: e.target.value })
          }
          required
        />

        <input
          placeholder="Address"
          onChange={(e) =>
            setAddress({ ...address, address: e.target.value })
          }
          required
        />

        <input
          placeholder="City"
          onChange={(e) =>
            setAddress({ ...address, city: e.target.value })
          }
          required
        />

        <input
          placeholder="State"
          onChange={(e) =>
            setAddress({ ...address, state: e.target.value })
          }
          required
        />

        <input
          placeholder="Pincode"
          onChange={(e) =>
            setAddress({ ...address, pincode: e.target.value })
          }
          required
        />

        <button>Continue to Payment</button>
      </form>
    </div>
  );
}

export default Address;