import { Link, useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        padding: "30px",
        boxShadow: "0 0 10px rgba(0,0,0,0.2)",
        borderRadius: "12px",
        background: "#fff",
      }}
    >
      <h1 style={{ textAlign: "center" }}>👤 My Profile</h1>

      <h3>{user?.name || "NovaCart User"}</h3>

      <p>📧 {user?.email}</p>

      <hr />

      <Link to="/orders" className="cart-btn">
        📦 My Orders
      </Link>

      <br /><br />

      <Link to="/wishlist" className="cart-btn">
        ❤️ Wishlist
      </Link>

      <br /><br />

      <Link to="/address" className="cart-btn">
        📍 Manage Address
      </Link>

      <br /><br />

      <button className="cart-btn">
        💳 Payment Methods
      </button>

      <br /><br />

      <button className="cart-btn">
        ⚙ Settings
      </button>

      <br /><br />

      <Link to="/home" className="cart-btn">
        🛍 Continue Shopping
      </Link>

      <br /><br />

      <button
        className="cart-btn"
        style={{ background: "red", color: "white" }}
        onClick={logout}
      >
        🚪 Logout
      </button>
    </div>
  );
}

export default Profile;