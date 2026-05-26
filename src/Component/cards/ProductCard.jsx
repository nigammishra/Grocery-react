import React from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const handleAddClick = () => {
  Swal.fire({
    icon: "success",
    title: "Added to Cart",
    text: "Product has been added to your cart!",
    showConfirmButton: false,
    timer: 1500,
  });
};

function ProductCard({ image, name, price, oldPrice, category }) {
  return (
    <div className="card card-product">
      <div className="card-body">
        <div className="text-center position-relative">
          <Link to="#">
            <img src={image} className="mb-3 img-fluid" alt={name} />
          </Link>

          <div className="card-product-action">
            <Link to="#" className="btn-action">
              👁️
            </Link>
            <Link to="#" className="btn-action">
              ❤️
            </Link>
          </div>
        </div>

        <div className="text-small mb-1">
          <small>{category}</small>
        </div>

        <h2 className="fs-6">{name}</h2>

        <div className="d-flex justify-content-between align-items-center mt-3">
          <div>
            <span className="text-dark">₹{price}</span>{" "}
            <span className="text-decoration-line-through text-muted">
              ₹{oldPrice}
            </span>
          </div>
        </div>

        <div className="d-grid mt-2">
          <button className="btn btn-primary btn-sm" onClick={handleAddClick}>
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
