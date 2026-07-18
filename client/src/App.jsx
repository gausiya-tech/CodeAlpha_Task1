import Profile from "./pages/Profile"; 
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

import Wishlist from "./pages/Wishlist";
import MyOrders from "./pages/MyOrders";
import Address from "./pages/Address";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* Home */}
        <Route path="/home" element={<Home />} />

        {/* Product Details */}
        <Route path="/product/:id" element={<ProductDetails />} />

        {/* Cart */}
        <Route path="/cart" element={<Cart />} />

        {/* Checkout */}
        <Route path="/checkout" element={<Checkout />} />
      
        <Route path="/wishlist"  element={<Wishlist />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/orders" element={<MyOrders />} />
        <Route path="/address" element={<Address />} />
        <Route path="/order-success" element={<OrderSuccess />} 
        
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;

