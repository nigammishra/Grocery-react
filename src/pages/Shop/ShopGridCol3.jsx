import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { MagnifyingGlass } from "react-loader-spinner";

import CategorySidebar from "../../Component/Shop/CategorySidebar";
import ShopHeader from "../../Component/Shop/ShopHeader";
import ProductGrid from "../../Component/Shop/ProductGrid";
import ShopPagination from "../../Component/Shop/ShopPagination";

import popularProducts from "../../data/popularProductsData";

const ShopGridCol3 = () => {
  const [loaderStatus, setLoaderStatus] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoaderStatus(false);
    }, 1000);
  }, []);

  const { categoryName } = useParams();

  const decodedCategory = decodeURIComponent(categoryName || "");

  const filteredProducts = decodedCategory
    ? popularProducts.filter((product) => product.category === decodedCategory)
    : popularProducts;

  return (
    <div className="container">
      <div className="row fixed-side">
        <div className="col-md-3">
          <CategorySidebar />
        </div>

        <div className="col-lg-9 col-md-8">
          {loaderStatus ? (
            <div className="loader-container text-center mt-5">
              <MagnifyingGlass
                visible={true}
                height="100"
                width="100"
                ariaLabel="magnifying-glass-loading"
                glassColor="#c0efff"
                color="#0aad0a"
              />
            </div>
          ) : (
            <>
              <ShopHeader />
              <ProductGrid products={filteredProducts} />
              <ShopPagination />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShopGridCol3;
