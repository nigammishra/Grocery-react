import React from "react";

const ShippingPolicy = () => {
  return (
    <div className="coupons-container">
      <div className="section-head text-center mt-4">
        <h1 className="h3style" style={{ color: "green" }}>
          Shipping Policy - Apna Kirana
        </h1>
        <div className="wt-separator bg-primarys"></div>
        <div className="wt-separator2 bg-primarys"></div>
      </div>

      <div className="coupons-list">
        <div className="coupon-card">
          <p>Last Updated: {new Date().toLocaleDateString()}</p>

          <h5>1. Order Processing</h5>
          <p>Orders processed within 24 hours.</p>

          <h5>2. Delivery Time</h5>
          <p>Delivered within 1-3 business days.</p>

          <h5>3. Shipping Charges</h5>
          <p>Displayed at checkout.</p>

          <h5>4. Delivery Areas</h5>
          <p>Currently local delivery available.</p>

          <h5>5. Delays</h5>
          <p>Due to weather or traffic conditions.</p>

          <h5>6. Contact Us</h5>
          <p>support@apnakirana.com</p>
        </div>
      </div>
    </div>
  );
};

export default ShippingPolicy;
