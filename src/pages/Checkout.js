import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("");
  const navigate = useNavigate();

  const placeOrder = () => {
    if (!address || !payment) {
      alert("Please enter address and select payment method");
      return;
    }

    navigate("/success");
  };

  return (
    <div style={{ padding: "40px", background: "#f3f4f6", minHeight: "100vh" }}>
      <h1>Checkout</h1>

      <h3>Delivery Address</h3>
      <textarea
        placeholder="House no, Street, City, Pincode"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        style={{
          width: "100%",
          maxWidth: "450px",
          height: "120px",
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          marginBottom: "25px",
        }}
      />

      <h3>Payment Method</h3>

      <div style={{ marginBottom: "20px" }}>
        <label>
          <input
            type="radio"
            name="payment"
            onChange={() => setPayment("GPay")}
          />{" "}
          GPay
        </label>
        <br />
        <label>
          <input
            type="radio"
            name="payment"
            onChange={() => setPayment("COD")}
          />{" "}
          Cash on Delivery
        </label>
      </div>

      <button
        onClick={placeOrder}
        style={{
          background: "#4f46e5",
          color: "white",
          padding: "14px 30px",
          borderRadius: "10px",
          border: "none",
          fontSize: "16px",
        }}
      >
        Place Order
      </button>
    </div>
  );
}

export default Checkout;
