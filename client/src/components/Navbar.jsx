import { Link, useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaHeart,
  FaMoon,
  FaSun,
} from "react-icons/fa";

function Navbar({
  cartCount,
  search,
  setSearch,
  darkMode,
  setDarkMode,
}) {
    const navigate = useNavigate();

const user = JSON.parse(localStorage.getItem("user"));

const handleLogout = () => {
  localStorage.removeItem("user");
  navigate("/login");
  window.location.reload();
};
  return (
    <nav className="navbar">

      <Link to="/home" className="logo">
         🛍 NovaCart
      </Link>

      <input
        type="text"
        placeholder="Search products..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div
        style={{
          display: "flex",
          gap: "15px",
          alignItems: "center",
        }}
      >

        <button
          className="theme-btn"
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        <Link
          to="/wishlist"
          className="cart-btn"
        >
          <FaHeart />
          Wishlist
        </Link>

        <Link
          to="/cart"
          className="cart-btn"
        >
          <FaShoppingCart />
          Cart ({cartCount})
        </Link>
       {user ? (
  <div style={{ display: "flex", gap: "10px" }}>
    <Link to="/profile" className="cart-btn">
      👤 My Profile
    </Link>

    
  </div>
) : (
  <Link to="/login" className="cart-btn">
    Login
  </Link>
)}
      </div>

    </nav>
  );
}

export default Navbar;
