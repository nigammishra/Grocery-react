import { Link } from "react-router-dom";
import Slider from "react-slick";
import bannerdeal from "../../images/banner-deal1.jpg";
import product11 from "../../images/product-img-11.jpg";
import product12 from "../../images/product-img-12.jpg";
import product13 from "../../images/product-img-13.jpg";

const settings1 = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  initialSlide: 1,
  responsive: [
    {
      breakpoint: 1600,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
        dots: true,
      },
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        initialSlide: 1,
      },
    },
    {
      breakpoint: 900,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        initialSlide: 1,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        initialSlide: 1,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        initialSlide: 1,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
  autoplay: true,
  autoplaySpeed: 2000,
};

function DailyBestSells() {
  return (
    <>
      <section>
        <div className="container">
          <div className="row">
            <div className="col-md-12 mb-6">
              <div className="section-head text-center mt-8">
                <h3 className="h3style" data-title="Daily Best Sells">
                  Daily Best Sells
                </h3>
                <div className="wt-separator bg-primarys"></div>
                <div className="wt-separator2 bg-primarys"></div>
              </div>
            </div>
          </div>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            <div className="col-md-3 fade-in-left">
              <div
                className=" pt-8 px-8 rounded-3"
                style={{
                  background: `url(${bannerdeal})no-repeat`,
                  backgroundSize: "cover",
                  height: 400,
                }}
              >
                <div>
                  <h3 className="fw-bold text-white">
                    100% Organic Coffee Beans.
                  </h3>
                  <p className="text-white">Get the best deal before close.</p>
                  <Link to="#!" className="btn btn-primary">
                    Shop Now{" "}
                    <i className="feather-icon icon-arrow-right ms-1" />
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-9 ">
              <div className="image-itemss">
                <Slider {...settings1}>
                  <div className="images swiper-slide px-4 ">
                    <div className="col ">
                      <div className="card card-product">
                        <div className="card-body">
                          <div className="text-center  position-relative ">
                            {" "}
                            <Link to="#!">
                              <img
                                src={product11}
                                alt="Grocery Ecommerce Template"
                                className="mb-3 img-fluid"
                              />
                            </Link>
                            <div className="card-product-action">
                              <Link
                                to="#!"
                                className="btn-action"
                                data-bs-toggle="modal"
                                data-bs-target="#quickViewModal"
                              >
                                <i
                                  className="bi bi-eye"
                                  data-bs-toggle="tooltip"
                                  data-bs-html="true"
                                  title="Quick View"
                                />
                              </Link>
                              <Link
                                to="#!"
                                className="btn-action"
                                data-bs-toggle="tooltip"
                                data-bs-html="true"
                                title="Wishlist"
                              >
                                <i className="bi bi-heart" />
                              </Link>
                              <Link
                                to="#!"
                                className="btn-action"
                                data-bs-toggle="tooltip"
                                data-bs-html="true"
                                title="Compare"
                              >
                                <i className="bi bi-arrow-left-right" />
                              </Link>
                            </div>
                          </div>
                          <div className="text-small mb-1">
                            <Link
                              to="#!"
                              className="text-decoration-none text-muted"
                            >
                              <small>Fruits &amp; Vegetables</small>
                            </Link>
                          </div>
                          <h2 className="fs-6">
                            <Link
                              to="#!"
                              className="text-inherit text-decoration-none"
                            >
                              Golden Pineapple
                            </Link>
                          </h2>
                          <div className="d-flex justify-content-between align-items-center mt-3">
                            <div>
                              <span className="text-dark">$13</span>{" "}
                              <span className="text-decoration-line-through text-muted">
                                $18
                              </span>
                            </div>
                            <div>
                              <small className="text-warning">
                                {" "}
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-half" />
                              </small>
                              <span>
                                <small>4.5</small>
                              </span>
                            </div>
                          </div>
                          <div className="d-grid mt-2">
                            <Link to="#!" className="btn btn-primary ">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={16}
                                height={16}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="feather feather-plus"
                              >
                                <line x1={12} y1={5} x2={12} y2={19} />
                                <line x1={5} y1={12} x2={19} y2={12} />
                              </svg>{" "}
                              Add to cart{" "}
                            </Link>
                          </div>
                          <div className="d-flex justify-content-start text-center mt-3">
                            <div
                              className="deals-countdown w-100"
                              data-countdown="2022/11/11 00:00:00"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="images swiper-slide px-4">
                    <div className="col">
                      <div className="card card-product">
                        <div className="card-body">
                          <div className="text-center  position-relative ">
                            {" "}
                            <Link to="#!">
                              <img
                                src={product12}
                                alt="Grocery Ecommerce Template"
                                className="mb-3 img-fluid"
                              />
                            </Link>
                            <div className="card-product-action">
                              <Link
                                to="#!"
                                className="btn-action"
                                data-bs-toggle="modal"
                                data-bs-target="#quickViewModal"
                              >
                                <i
                                  className="bi bi-eye"
                                  data-bs-toggle="tooltip"
                                  data-bs-html="true"
                                  title="Quick View"
                                />
                              </Link>
                              <Link
                                to="#!"
                                className="btn-action"
                                data-bs-toggle="tooltip"
                                data-bs-html="true"
                                title="Wishlist"
                              >
                                <i className="bi bi-heart" />
                              </Link>
                              <Link
                                to="#!"
                                className="btn-action"
                                data-bs-toggle="tooltip"
                                data-bs-html="true"
                                title="Compare"
                              >
                                <i className="bi bi-arrow-left-right" />
                              </Link>
                            </div>
                          </div>
                          <div className="text-small mb-1">
                            <Link
                              to="#!"
                              className="text-decoration-none text-muted"
                            >
                              <small>Fruits &amp; Vegetables</small>
                            </Link>
                          </div>
                          <h2 className="fs-6">
                            <Link
                              to="#!"
                              className="text-inherit text-decoration-none"
                            >
                              Golden Pineapple
                            </Link>
                          </h2>
                          <div className="d-flex justify-content-between align-items-center mt-3">
                            <div>
                              <span className="text-dark">$13</span>{" "}
                              <span className="text-decoration-line-through text-muted">
                                $18
                              </span>
                            </div>
                            <div>
                              <small className="text-warning">
                                {" "}
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-half" />
                              </small>
                              <span>
                                <small>4.5</small>
                              </span>
                            </div>
                          </div>
                          <div className="d-grid mt-2">
                            <Link to="#!" className="btn btn-primary ">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={16}
                                height={16}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="feather feather-plus"
                              >
                                <line x1={12} y1={5} x2={12} y2={19} />
                                <line x1={5} y1={12} x2={19} y2={12} />
                              </svg>{" "}
                              Add to cart{" "}
                            </Link>
                          </div>
                          <div className="d-flex justify-content-start text-center mt-3">
                            <div
                              className="deals-countdown w-100"
                              data-countdown="2022/11/11 00:00:00"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="images swiper-slide px-4">
                    <div className="col">
                      <div className="card card-product">
                        <div className="card-body">
                          <div className="text-center  position-relative ">
                            {" "}
                            <Link to="#!">
                              <img
                                src={product13}
                                alt="Grocery Ecommerce Template"
                                className="mb-3 img-fluid"
                              />
                            </Link>
                            <div className="card-product-action">
                              <Link
                                to="#!"
                                className="btn-action"
                                data-bs-toggle="modal"
                                data-bs-target="#quickViewModal"
                              >
                                <i
                                  className="bi bi-eye"
                                  data-bs-toggle="tooltip"
                                  data-bs-html="true"
                                  title="Quick View"
                                />
                              </Link>
                              <Link
                                to="#!"
                                className="btn-action"
                                data-bs-toggle="tooltip"
                                data-bs-html="true"
                                title="Wishlist"
                              >
                                <i className="bi bi-heart" />
                              </Link>
                              <Link
                                to="#!"
                                className="btn-action"
                                data-bs-toggle="tooltip"
                                data-bs-html="true"
                                title="Compare"
                              >
                                <i className="bi bi-arrow-left-right" />
                              </Link>
                            </div>
                          </div>
                          <div className="text-small mb-1">
                            <Link
                              to="#!"
                              className="text-decoration-none text-muted"
                            >
                              <small>Fruits &amp; Vegetables</small>
                            </Link>
                          </div>
                          <h2 className="fs-6">
                            <Link
                              to="#!"
                              className="text-inherit text-decoration-none"
                            >
                              Golden Pineapple
                            </Link>
                          </h2>
                          <div className="d-flex justify-content-between align-items-center mt-3">
                            <div>
                              <span className="text-dark">$13</span>{" "}
                              <span className="text-decoration-line-through text-muted">
                                $18
                              </span>
                            </div>
                            <div>
                              <small className="text-warning">
                                {" "}
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-half" />
                              </small>
                              <span>
                                <small>4.5</small>
                              </span>
                            </div>
                          </div>
                          <div className="d-grid mt-2">
                            <Link to="#!" className="btn btn-primary ">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={16}
                                height={16}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="feather feather-plus"
                              >
                                <line x1={12} y1={5} x2={12} y2={19} />
                                <line x1={5} y1={12} x2={19} y2={12} />
                              </svg>{" "}
                              Add to cart{" "}
                            </Link>
                          </div>
                          <div className="d-flex justify-content-start text-center mt-3">
                            <div
                              className="deals-countdown w-100"
                              data-countdown="2022/11/11 00:00:00"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="images swiper-slide px-4">
                    <div className="col">
                      <div className="card card-product">
                        <div className="card-body">
                          <div className="text-center  position-relative ">
                            {" "}
                            <Link to="#!">
                              <img
                                src={product13}
                                alt="Grocery Ecommerce Template"
                                className="mb-3 img-fluid"
                              />
                            </Link>
                            <div className="card-product-action">
                              <Link
                                to="#!"
                                className="btn-action"
                                data-bs-toggle="modal"
                                data-bs-target="#quickViewModal"
                              >
                                <i
                                  className="bi bi-eye"
                                  data-bs-toggle="tooltip"
                                  data-bs-html="true"
                                  title="Quick View"
                                />
                              </Link>
                              <Link
                                to="#!"
                                className="btn-action"
                                data-bs-toggle="tooltip"
                                data-bs-html="true"
                                title="Wishlist"
                              >
                                <i className="bi bi-heart" />
                              </Link>
                              <Link
                                to="#!"
                                className="btn-action"
                                data-bs-toggle="tooltip"
                                data-bs-html="true"
                                title="Compare"
                              >
                                <i className="bi bi-arrow-left-right" />
                              </Link>
                            </div>
                          </div>
                          <div className="text-small mb-1">
                            <Link
                              to="#!"
                              className="text-decoration-none text-muted"
                            >
                              <small>Fruits &amp; Vegetables</small>
                            </Link>
                          </div>
                          <h2 className="fs-6">
                            <Link
                              to="#!"
                              className="text-inherit text-decoration-none"
                            >
                              Golden Pineapple
                            </Link>
                          </h2>
                          <div className="d-flex justify-content-between align-items-center mt-3">
                            <div>
                              <span className="text-dark">$13</span>{" "}
                              <span className="text-decoration-line-through text-muted">
                                $18
                              </span>
                            </div>
                            <div>
                              <small className="text-warning">
                                {" "}
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-fill" />
                                <i className="bi bi-star-half" />
                              </small>
                              <span>
                                <small>4.5</small>
                              </span>
                            </div>
                          </div>
                          <div className="d-grid mt-2">
                            <Link to="#!" className="btn btn-primary ">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={16}
                                height={16}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="feather feather-plus"
                              >
                                <line x1={12} y1={5} x2={12} y2={19} />
                                <line x1={5} y1={12} x2={19} y2={12} />
                              </svg>{" "}
                              Add to cart{" "}
                            </Link>
                          </div>
                          <div className="d-flex justify-content-start text-center mt-3">
                            <div
                              className="deals-countdown w-100"
                              data-countdown="2022/11/11 00:00:00"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Slider>
              </div>
            </div>
          </div>
        </div>
      </section>
      ;
    </>
  );
}
export default DailyBestSells;
