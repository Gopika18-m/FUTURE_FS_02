import React from "react";
import { Link } from "react-router-dom";

function Success() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#ecfeff",
      }}
    >
      <h1 style={{ color: "#16a34a" }}>✅ Order Successful!</h1>
      <p>Your order has been placed successfully.</p>

      <Link to="/">
        <button
          style={{
            marginTop: "20px",
            background: "#4f46e5",
            color: "white",
            padding: "10px 24px",
            borderRadius: "8px",
            border: "none",
          }}
        >
          Go to Home
        </button>
      </Link>
    </div>
  );
}

export default Success;
