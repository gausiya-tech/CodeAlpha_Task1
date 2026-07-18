import { Link } from "react-router-dom";

function MyOrders() {
  const orders = [
    {
      id: 1,
      product: "Wireless Headphones",
      price: 2499,
      status: "Delivered",
    },
    {
      id: 2,
      product: "Sonata Women's Watch",
      price: 1999,
      status: "Processing",
    },
    {
      id: 3,
      product: "Bluetooth Speaker",
      price: 1499,
      status: "Shipped",
    },
  ];

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <h1>📦 My Orders</h1>

      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            marginTop: "20px",
          }}
        >
          <h3>{order.product}</h3>
          <p>Price: ₹{order.price}</p>
          <p>Status: {order.status}</p>
        </div>
      ))}

      <br />

      <Link to="/" className="cart-btn">
        Continue Shopping
      </Link>
    </div>
  );
}

export default MyOrders;