import React from "react";
import { Link } from "react-router-dom";

const ShopHeader = () => {
  return (
    <>
      <div className="card mb-4 bg-light border-0">
        <div className="card-body p-9">
          <h1 className="mb-0">Snacks &amp; Munchies</h1>
        </div>
      </div>
      <div className="d-md-flex justify-content-between align-items-center">
        <div>
          <p className="mb-3 mb-md-0">
            {" "}
            <span className="text-dark">24 </span> Products found{" "}
          </p>
        </div>

        <div className="d-flex justify-content-between align-items-center">
          <Link to="/ShopListCol" className="text-muted me-3">
            <i className="bi bi-list-ul" />
          </Link>
          <Link to="/ShopGridCol3" className=" me-3 active">
            <i className="bi bi-grid" />
          </Link>
          <Link to="/Shop" className="me-3 text-muted">
            <i className="bi bi-grid-3x3-gap" />
          </Link>

          <div className="me-2">
            <select className="form-select" aria-label="Default select example">
              <option selected>Show: 50</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={30}>30</option>
            </select>
          </div>

          <div>
            <select className="form-select" aria-label="Default select example">
              <option selected>Sort by: Featured</option>
              <option value="Low to High">Price: Low to High</option>
              <option value="High to Low"> Price: High to Low</option>
              <option value="Release Date"> Release Date</option>
              <option value="Avg. Rating"> Avg. Rating</option>
            </select>
          </div>
        </div>
      </div>
    </>
  );
};
export default ShopHeader;
