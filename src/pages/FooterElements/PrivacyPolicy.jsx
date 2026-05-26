import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="coupons-container">
      <div className="section-head text-center mt-4">
        <h1 className="h3style" style={{ color: "green" }}>
          Privacy Policy - Apna Kirana
        </h1>
        <div className="wt-separator bg-primarys"></div>
        <div className="wt-separator2 bg-primarys"></div>
      </div>

      <div className="coupons-list">
        <div className="coupon-card">
          <p>Last Updated: {new Date().toLocaleDateString()}</p>

          <h5>1. Information We Collect</h5>
          <p>
            Name, phone number, email address, delivery address and payment
            details.
          </p>

          <h5>2. How We Use Your Information</h5>
          <ul>
            <li>To process your orders</li>
            <li>To communicate updates</li>
            <li>To improve services</li>
            <li>Customer support</li>
          </ul>

          <h5>3. Payment Information</h5>
          <p>Payments are securely processed through trusted gateways.</p>

          <h5>4. Data Protection</h5>
          <p>We implement security measures to protect your information.</p>

          <h5>5. Contact Us</h5>
          <p>support@apnakirana.com</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
