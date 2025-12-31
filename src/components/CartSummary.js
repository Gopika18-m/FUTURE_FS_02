import React from "react";

function CartSummary({ cartItems }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div
      style={{
        position: "fixed",
        right: "20px",
        bottom: "20px",
        backgroundColor: "#ffffff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
        width: "260px",
        zIndex: 9999,
      }}
    >
      <h3 style={{ marginBottom: "10px" }}>Cart Summary</h3>
      {cartItems.map((item, index) => (
        <div key={index} style={{ display: "flex", justifyContent: "space-between" }}>
          <span>{item.name}</span>
          <span>₹{item.price}</span>
        </div>
      ))}
      <hr style={{ margin: "10px 0" }} />
      <div style={{ fontWeight: "600", display: "flex", justifyContent: "space-between" }}>
        <span>Total</span>
        <span>₹{total}</span>
      </div>
      <button
        style={{
          marginTop: "10px",
          padding: "8px 14px",
          width: "100%",
          backgroundColor: "#10b981",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Checkout
      </button>
    </div>
  );
}

export default CartSummary;
