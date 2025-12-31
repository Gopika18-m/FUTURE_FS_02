import React, { useState } from "react";

function Home({ addToCart }) {
  const [search, setSearch] = useState("");

  const products = [
    {
      id: 1,
      name: "Wireless Speaker",
      price: 2499,
      image: "/images/speaker.jpeg",
      reviews: ["Great sound!", "Worth the price"],
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 3999,
      image: "/images/watch.jpeg",
      reviews: ["Battery is good", "Stylish design"],
    },
    {
      id: 3,
      name: "Headphones",
      price: 5999,
      image: "/images/headphones.jpeg",
      reviews: ["Noise cancellation is amazing"],
    },
  ];

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "40px", background: "#f3f4f6" }}>
      <h1 style={{ marginBottom: "20px" }}>Products</h1>

      <input
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "100%",
          maxWidth: "300px",
          marginBottom: "30px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "25px",
        }}
      >
        {filteredProducts.map((p) => (
          <div
            key={p.id}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={p.image}
              alt={p.name}
              style={{ width: "100%", height: "180px", objectFit: "contain" }}
            />

            <h3>{p.name}</h3>
            <p>₹{p.price}</p>

            <button
              onClick={() => addToCart(p)}
              style={{
                background: "#4f46e5",
                color: "white",
                padding: "8px 14px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>

            <div style={{ marginTop: "15px" }}>
              <strong>Reviews:</strong>
              {p.reviews.map((r, i) => (
                <p key={i} style={{ fontSize: "14px" }}>
                  ⭐ {r}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
