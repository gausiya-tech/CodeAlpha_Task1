
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Wishlist() {
  const {
    wishlist,
    addToCart,
    removeFromWishlist,
  } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="empty-cart">
        <h1>❤️ Wishlist Empty</h1>

        <Link to="/">
          <button className="shop-btn">
            Continue Shopping
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">

      <h1 className="cart-title">
        My Wishlist
      </h1>

      {wishlist.map((item) => (
        <div className="cart-card" key={item.id}>

          <img
            src={item.image}
            alt={item.name}
          />

          <div className="cart-info">
            <h3>{item.name}</h3>

            <p>₹{item.price}</p>
          </div>

          <button
            className="checkout-btn"
            onClick={() => addToCart(item)}
          >
            Add to Cart
          </button>

          <button
            className="delete-btn"
            onClick={() =>
              removeFromWishlist(item.id)
            }
          >
            Remove
          </button>

        </div>
      ))}
    </div>
  );
}

export default Wishlist;
