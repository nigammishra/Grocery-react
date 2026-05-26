import React from "react";
import ProductCard from "../cards/ProductCard";

const ProductGrid = ({ products }) => {
  return (
    <div className="row g-4 row-cols-xl-3 row-cols-lg-3 row-cols-2 row-cols-md-2 mt-2">
      {products.map((product) => (
        <div className="col" key={product.id}>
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
  );
};

export default ProductGrid;
