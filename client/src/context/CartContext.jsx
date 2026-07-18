
import { createContext, useContext, useState } from "react";
import { toast } from "react-toastify";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // ------------------ CART ------------------

  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      );

      toast.success("Quantity Updated 🛒");
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);

      toast.success("Product Added To Cart 🛍");
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
    toast.error("Product Removed");
  };

  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // ------------------ WISHLIST ------------------

  const addToWishlist = (product) => {
    const exist = wishlist.find(
      (item) => item.id === product.id
    );

    if (!exist) {
      setWishlist([...wishlist, product]);
      toast.success("Added To Wishlist ❤️");
    } else {
      toast.info("Already In Wishlist");
    }
  };

  const removeFromWishlist = (id) => {
    setWishlist(
      wishlist.filter((item) => item.id !== id)
    );

    toast.error("Removed From Wishlist");
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,

        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,

        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);

