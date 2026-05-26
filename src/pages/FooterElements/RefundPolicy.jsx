import React from "react";

const RefundPolicy = () => {
  return (
    <div className="coupons-container">
      <div className="section-head text-center mt-4">
        <h1 className="h3style" style={{ color: "green" }}>
          Refund Policy - Apna Kirana
        </h1>
        <div className="wt-separator bg-primarys"></div>
        <div className="wt-separator2 bg-primarys"></div>
      </div>

      <div className="coupons-list">
        <div className="coupon-card">
          <p>Last Updated: {new Date().toLocaleDateString()}</p>

          <h5>1. Order Cancellation</h5>
          <p>Orders can be cancelled before dispatch.</p>

          <h5>2. Refund Eligibility</h5>
          <ul>
            <li>Damaged product</li>
            <li>Incorrect item</li>
            <li>Missing product</li>
          </ul>

          <h5>3. Refund Process</h5>
          <p>Refund credited within 5-7 business days.</p>

          <h5>4. Non-Refundable Items</h5>
          <p>Perishable goods are not refundable unless damaged.</p>

          <h5>5. Contact Us</h5>
          <p>support@apnakirana.com</p>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;
