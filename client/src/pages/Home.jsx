import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

function Home() {
  const { cart, addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products
    .filter((item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        item.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  return (
    <div className={darkMode ? "dark-mode" : "light-mode"}>

      <Navbar
        cartCount={cart.length}
        search={search}
        setSearch={setSearch}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to NovaCart</h1>
          <p>Where Quality Meets Great Value — Everything You Need, All in One Place.</p>
          <button>Shop Now</button>
        </div>
      </section>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          margin: "25px",
        }}
      >
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="filter"
        >
          <option value="All">All Categories</option>
          <option value="Headphones">Headphones</option>
          <option value="Watches">Watches</option>
          <option value="Accessories">Accessories</option>
          <option value="Speakers">Speakers</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="filter"
        >
          <option value="">Sort By Price</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>
      </div>

      <h1 className="title">Featured Products</h1>

      <p
        style={{
          textAlign: "center",
          marginBottom: "20px",
          fontWeight: "bold",
        }}
      >
        Total Products: {filteredProducts.length}
      </p>

      {loading ? (
        <h2 style={{ textAlign: "center" }}>
          Loading...
        </h2>
      ) : (
        <div className="products">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                addToCart={addToCart}
              />
            ))
          ) : (
            <h2
              style={{
                textAlign: "center",
                width: "100%",
                color: "red",
              }}
            >
              No Products Found
            </h2>
          )}
        </div>
      )}

      <Footer />

    </div>
  );
}

export default Home;