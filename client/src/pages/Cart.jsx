
import { Link } from "react-router-dom";
import {
  FaTrash,
  FaPlus,
  FaMinus,
  FaShoppingBag,
} from "react-icons/fa";

import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <FaShoppingBag size={80} color="#2563eb" />

        <h1>Your Cart is Empty</h1>

        <p>Add some amazing products to your cart.</p>

        <Link to="/home">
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
        Shopping Cart
      </h1>

      <div className="cart-container">

        <div className="cart-items">

          {cart.map((item) => (
            <div className="cart-card" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
              />

              <div className="cart-info">

                <h3>{item.name}</h3>

                <p>₹{item.price}</p>

                <div className="quantity">

                  <button
                    onClick={() =>
                      decreaseQuantity(item.id)
                    }
                  >
                    <FaMinus />
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      increaseQuantity(item.id)
                    }
                  >
                    <FaPlus />
                  </button>

                </div>

              </div>

              <button
                className="delete-btn"
                onClick={() =>
                  removeFromCart(item.id)
                }
              >
                <FaTrash />
              </button>

            </div>
          ))}

        </div>

        <div className="summary">

          <h2>Order Summary</h2>

          <hr />

          <h3>Total Items : {cart.length}</h3>

          <h2>Total : ₹{total}</h2>

          <Link to="/address">
            <button className="checkout-btn">
              Proceed to Checkout
            </button>
          </Link>

          <Link to="/">
            <button className="continue-btn">
              Continue Shopping
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Cart;

