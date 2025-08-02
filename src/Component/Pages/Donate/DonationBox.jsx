import React, { useState } from "react";
import "./DonationBox.css";

const DonationBox = () => {
  const [donorType, setDonorType] = useState("Indian");
  const [paymentMethod, setPaymentMethod] = useState("QR Payment");

  return (
    <div className="donation-box">
      <div className="toggle-buttons">
        <button
          className={donorType === "Indian" ? "active" : ""}
          onClick={() => setDonorType("Indian")}
        >
          Indian
        </button>
        <button
          className={donorType === "Foreign" ? "active" : ""}
          onClick={() => setDonorType("Foreign")}
        >
          Foreign
        </button>
      </div>

      <h3>{donorType} Donor</h3>

      <label>Payment Options:</label>
      <select
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
      >
        <option>QR Payment</option>
        <option>UPI</option>
        <option>Net Banking</option>
        <option>Credit/Debit Card</option>
      </select>

      <button className="donate-button">Donate</button>

      {donorType === "Indian" && (
        <div className="info">
          <h4>Tax Benefits for Indian donor</h4>
          <p>
            All donations to SAATH are eligible for a 50% tax exemption under
            Section 80G of the Income Tax Act, 1961. To claim this benefit,
            Indian donors must provide their PAN number and complete address, as
            required for generating the 10BE certificate per Income Tax
            guidelines. Your information will be kept confidential and used
            solely for compliance purposes. Please note that refunds will not be
            processed after the tax exemption certificate is issued.
          </p>
        </div>
      )}
    </div>
  );
};

export default DonationBox;
