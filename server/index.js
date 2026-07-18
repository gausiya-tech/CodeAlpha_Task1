const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();
const authRoutes = require("./routes/auth");

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    family: 4,
  })
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((err) => {
    console.log("❌ MongoDB Error:", err);
  });
// Products Data
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Headphones",
    price: 2499,
    rating: 4.8,
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Watches",
    price: 3999,
    rating: 4.6,
    discount: "15% OFF",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400",
  },
  {
    id: 3,
    name: "Gaming Mouse",
    category: "Accessories",
    price: 999,
    rating: 4.7,
    discount: "10% OFF",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400",
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    category: "Speakers",
    price: 1499,
    rating: 4.5,
    discount: "25% OFF",
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=400",
  },
  {
    id: 5,
    name: "Apple AirPods Pro",
    category: "Headphones",
    price: 19999,
    rating: 4.9,
    discount: "10% OFF",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400",
  },
  {
    id: 6,
    name: "Sony WH-1000XM5",
    category: "Headphones",
    price: 28999,
    rating: 4.9,
    discount: "18% OFF",
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400",
  },
  {
    id: 7,
    name: "boAt Rockerz 550",
    category: "Headphones",
    price: 1999,
    rating: 4.4,
    discount: "35% OFF",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
  },
  {
    id: 8,
    name: "Noise ColorFit Pro",
    category: "Watches",
    price: 3499,
    rating: 4.5,
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
  },
  {
    id: 9,
    name: "JBL Flip 6",
    category: "Speakers",
    price: 7999,
    rating: 4.8,
    discount: "15% OFF",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
  },
  {
    id: 10,
    name: "Logitech G Pro Mouse",
    category: "Accessories",
    price: 3499,
    rating: 4.9,
    discount: "12% OFF",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400",
  },
  {
  id: 11,
  name: "iPhone 16",
  category: "Mobiles",
  price: 79999,
  rating: 4.9,
  discount: "5% OFF",
  image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
},
{
  id: 12,
  name: "Samsung Galaxy S25 Ultra",
  category: "Mobiles",
  price: 99999,
  rating: 4.8,
  discount: "8% OFF",
  image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400",
},
{
  id: 13,
  name: "OnePlus 13",
  category: "Mobiles",
  price: 64999,
  rating: 4.7,
  discount: "12% OFF",
  image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400",
},
{
  id: 14,
  name: "MacBook Air M4",
  category: "Laptops",
  price: 114999,
  rating: 4.9,
  discount: "10% OFF",
  image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=400",
},
{
  id: 15,
  name: "HP Victus Gaming Laptop",
  category: "Laptops",
  price: 68999,
  rating: 4.7,
  discount: "18% OFF",
  image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
},
{
  id: 16,
  name: "Dell XPS 15",
  category: "Laptops",
  price: 129999,
  rating: 4.8,
  discount: "10% OFF",
  image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400",
},
{
  id: 17,
  name: "Mechanical Gaming Keyboard",
  category: "Gaming",
  price: 4999,
  rating: 4.8,
  discount: "15% OFF",
  image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400",
},
{
  id: 18,
  name: "PS5 DualSense Controller",
  category: "Gaming",
  price: 5999,
  rating: 4.9,
  discount: "10% OFF",
  image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400",
},
{
  id: 19,
  name: "Xbox Wireless Controller",
  category: "Gaming",
  price: 5499,
  rating: 4.8,
  discount: "12% OFF",
  image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400",
},
{
  id: 20,
  name: "Sony SRS-XB23 Speaker",
  category: "Speakers",
  price: 8999,
  rating: 4.7,
  discount: "18% OFF",
  image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400",
},
{
  id: 21,
  name: "Apple Watch Series 10",
  category: "Watches",
  price: 45999,
  rating: 4.9,
  discount: "8% OFF",
  image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400",
},
{
  id: 22,
  name: "Fire-Boltt Ninja",
  category: "Watches",
  price: 2499,
  rating: 4.5,
  discount: "30% OFF",
  image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
},
{
  id: 23,
  name: "boAt Wave Call",
  category: "Watches",
  price: 1999,
  rating: 4.4,
  discount: "35% OFF",
  image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400",
},
{
  id: 24,
  name: "Nothing Phone 3",
  category: "Mobiles",
  price: 42999,
  rating: 4.7,
  discount: "10% OFF",
  image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400",
},
{
  id: 25,
  name: "Google Pixel 10",
  category: "Mobiles",
  price: 69999,
  rating: 4.8,
  discount: "9% OFF",
  image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400",
},
{
  id: 26,
  name: "Lenovo Legion 5",
  category: "Laptops",
  price: 85999,
  rating: 4.8,
  discount: "15% OFF",
  image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
},
{
  id: 27,
  name: "ASUS ROG Strix",
  category: "Laptops",
  price: 99999,
  rating: 4.9,
  discount: "12% OFF",
  image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=400",
},
{
  id: 28,
  name: "Razer DeathAdder V3",
  category: "Gaming",
  price: 5999,
  rating: 4.8,
  discount: "14% OFF",
  image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400",
},
{
  id: 29,
  name: "Marshall Emberton Speaker",
  category: "Speakers",
  price: 14999,
  rating: 4.9,
  discount: "10% OFF",
  image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
},
{
  id: 30,
  name: "Mi Portable Bluetooth Speaker",
  category: "Speakers",
  price: 2499,
  rating: 4.6,
  discount: "20% OFF",
  image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400",
},
{
  id: 31,
  name: "Sonata Poze Women's Watch",
  category: "Watches",
  price: 2499,
  rating: 4.3,
  discount: "18% OFF",
  image: "/products/sonata-poze-watch.jpg",
}
];

// API
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Test Route
app.get("/", (req, res) => {
  res.send("Server is running successfully 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});