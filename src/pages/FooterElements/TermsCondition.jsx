import React from "react";

const TermsCondition = () => {
  return (
    <div className="coupons-container">
      <div className="section-head text-center mt-4">
        <h1 className="h3style" style={{ color: "green" }}>
          Terms & Conditions - Apna Kirana
        </h1>
        <div className="wt-separator bg-primarys"></div>
        <div className="wt-separator2 bg-primarys"></div>
      </div>

      <div className="coupons-list">
        <div className="coupon-card">
          <p>Last Updated: {new Date().toLocaleDateString()}</p>

          <h5>1. Use of Website</h5>
          <p>Use only for lawful purposes.</p>

          <h5>2. Product Information</h5>
          <p>Pricing or availability may vary.</p>

          <h5>3. Orders</h5>
          <p>We reserve the right to cancel orders.</p>

          <h5>4. Payments</h5>
          <p>Secure payment gateways used.</p>

          <h5>5. Liability</h5>
          <p>Not responsible for indirect losses.</p>

          <h5>6. Changes</h5>
          <p>Terms may be updated anytime.</p>

          <h5>7. Contact Us</h5>
          <p>support@apnakirana.com</p>
        </div>
      </div>
    </div>
  );
};

export default TermsCondition;
