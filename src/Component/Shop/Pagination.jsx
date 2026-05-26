import React from "react";

const Pagination = () => {
  return (
    <>
      <div className="row mt-8">
        <div className="col">
          {/* nav */}
          <nav>
            <ul className="pagination">
              <li className="page-item disabled">
                <Link
                  className="page-link  mx-1 rounded-3 "
                  to="#"
                  aria-label="Previous"
                >
                  <i className="fa fa-chevron-left" />
                </Link>
              </li>
              <li className="page-item ">
                <Link className="page-link  mx-1 rounded-3 active" to="#">
                  1
                </Link>
              </li>
              <li className="page-item">
                <Link className="page-link mx-1 rounded-3 text-body" to="#">
                  2
                </Link>
              </li>
              <li className="page-item">
                <Link className="page-link mx-1 rounded-3 text-body" to="#">
                  ...
                </Link>
              </li>
              <li className="page-item">
                <Link className="page-link mx-1 rounded-3 text-body" to="#">
                  12
                </Link>
              </li>
              <li className="page-item">
                <Link
                  className="page-link mx-1 rounded-3 text-body"
                  to="#"
                  aria-label="Next"
                >
                  <i className="fa fa-chevron-right" />
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Pagination;
