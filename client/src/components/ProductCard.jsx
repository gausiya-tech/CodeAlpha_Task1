
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaHeart,
  FaRegHeart,
  FaStar,
} from "react-icons/fa";

import { useCart } from "../context/CartContext";

function ProductCard({ item, addToCart }) {
  const [liked, setLiked] = useState(false);

  const { addToWishlist } = useCart();

  return (
    <div className="card">

      <span className="discount">
        {item.discount}
      </span>

      <button
        className="wishlist"
        onClick={() => {
          setLiked(!liked);
          addToWishlist(item);
        }}
      >
        {liked ? (
          <FaHeart color="red" />
        ) : (
          <FaRegHeart />
        )}
      </button>

      <Link to={`/product/${item.id}`}>
        <img
          src={item.image}
          alt={item.name}
        />
      </Link>

      <Link
        to={`/product/${item.id}`}
        style={{
          textDecoration: "none",
          color: "black",
        }}
      >
        <h3>{item.name}</h3>
      </Link>

      <p className="rating">
        <FaStar color="orange" /> {item.rating}
      </p>

      <p className="price">
        ₹{item.price}
      </p>

      <button
        onClick={() => addToCart(item)}
      >
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;

