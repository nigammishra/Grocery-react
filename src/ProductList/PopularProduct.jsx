import React from "react";

import ProductCard from "../Component/cards/ProductCard";
import popularProducts from "../data/popularProductsData";

const PopularProduct = () => {
  return (
    <div>
      <section className="my-lg-14 my-8">
        <div className="container">
          <div className="row">
            <div className="col-12 mb-6">
              <div className="section-head text-center mt-8">
                <h3 className="h3style" data-title="Popular Products">
                  Popular Products
                </h3>
                <div className="wt-separator bg-primarys"></div>
                <div className="wt-separator2 bg-primarys"></div>
              </div>
            </div>
          </div>
          <div className="row g-4 row-cols-lg-5 row-cols-2 row-cols-md-3">
            {popularProducts.map((product) => (
              <div className="col fade-zoom" key={product.id}>
                <ProductCard
                  image={product.image}
                  name={product.name}
                  price={product.price}
                  oldPrice={product.oldPrice}
                  category={product.category}
                  rating={product.rating}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PopularProduct;
