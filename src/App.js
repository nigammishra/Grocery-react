// react
import React from "react";
// css
import "./App.css";
// browserrouter
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// Components
import Header from "./Component/Header";
import Footer from "./Component/Footer";
// pages
import Home from "./pages/Home";

// Shop pages
import Shop from "./pages/Shop/Shop";
import ShopGridCol3 from "./pages/Shop/ShopGridCol3";
import ShopListCol from "./pages/Shop/ShopListCol";
import ShopCart from "./pages/Shop/ShopCart";
import ShopCheckOut from "./pages/Shop/ShopCheckOut";
import ShopWishList from "./pages/Shop/ShopWishList";

// Account pages
import MyAccountOrder from "./pages/Accounts/MyAccountOrder";
import MyAccountSetting from "./pages/Accounts/MyAcconutSetting";
import MyAcconutNotification from "./pages/Accounts/MyAcconutNotification";
import MyAcconutPaymentMethod from "./pages/Accounts/MyAcconutPaymentMethod";
import MyAccountAddress from "./pages/Accounts/MyAccountAddress";
import MyAccountForgetPassword from "./pages/Accounts/MyAccountForgetPassword";
import MyAccountSignIn from "./pages/Accounts/MyAccountSignIn";
import MyAccountSignUp from "./pages/Accounts/MyAccountSignUp";

import PrivacyPolicy from "./pages/FooterElements/PrivacyPolicy";
import RefundPolicy from "./pages/FooterElements/RefundPolicy";
import ShippingPolicy from "./pages/FooterElements/ShippingPolicy";
import TermsCondition from "./pages/FooterElements/TermsCondition";
const App = () => {
  return (
    <div>
      <Router>
        <Header />
        <Routes>
          <Route path="/Grocery-react/" element={<Home />} />
          {/* Shop pages */}

          <Route path="/Shop" element={<Shop />} />
          <Route path="/ShopGridCol3" element={<ShopGridCol3 />} />
          <Route path="/ShopListCol" element={<ShopListCol />} />
          <Route path="/ShopWishList" element={<ShopWishList />} />
          <Route path="/ShopCheckOut" element={<ShopCheckOut />} />
          <Route path="/ShopCart" element={<ShopCart />} />

          {/* Accounts pages */}
          <Route path="/MyAccountOrder" element={<MyAccountOrder />} />
          <Route path="/MyAccountSetting" element={<MyAccountSetting />} />
          <Route
            path="/MyAcconutNotification"
            element={<MyAcconutNotification />}
          />
          <Route
            path="/MyAcconutPaymentMethod"
            element={<MyAcconutPaymentMethod />}
          />
          <Route path="/MyAccountAddress" element={<MyAccountAddress />} />
          <Route
            path="/MyAccountForgetPassword"
            element={<MyAccountForgetPassword />}
          />
          <Route path="/MyAccountSignIn" element={<MyAccountSignIn />} />
          <Route path="/MyAccountSignUp" element={<MyAccountSignUp />} />

          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/shipping-policy" element={<ShippingPolicy />} />
          <Route path="/terms-condition" element={<TermsCondition />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
};

export default App;
