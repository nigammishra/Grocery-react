import { Zoom } from "react-awesome-reveal";
import clock from "../../images/clock.svg";
import gift from "../../images/gift.svg";
import package1 from "../../images/package.svg";
import refresh from "../../images/refresh-cw.svg";
import { Link } from "react-router-dom";

function FeaturesSection() {
  return (
    <>
      <section className="my-lg-14 my-8">
        <div className="container" style={{ marginTop: 50 }}>
          <div
            className="row justify-content-center  g-4"
            style={{ textAlign: "center" }}
          >
            <div className="col-md-3 col-sm-6 fade-zoom ">
              <Zoom>
                <div className="shadow-effect">
                  <div className="wt-icon-box-wraper center p-a25 p-b50 m-b30 bdr-1 bdr-gray bdr-solid corner-radius step-icon-box bg-white v-icon-effect">
                    <div className="icon-lg m-b20">
                      <div className="mb-6">
                        <img src={refresh} alt="refresh" />
                      </div>
                    </div>
                    <div className="icon-content">
                      <h3 className="h5 mb-3">Easy Returns</h3>
                      <p>
                        Not satisfied with a product? Return it at the doorstep
                        &amp; get a refund within hours. No questions asked
                        <Link to="#!">policy</Link>.
                      </p>
                    </div>
                  </div>
                </div>
              </Zoom>
            </div>
            <div className="col-md-3 col-sm-12 fade-zoom">
              <Zoom>
                <div className="shadow-effect">
                  <div className="wt-icon-box-wraper center p-a25 p-b50 m-b30 bdr-1 bdr-gray bdr-solid corner-radius step-icon-box bg-white v-icon-effect">
                    <div className="icon-lg m-b20">
                      <div className="mb-6">
                        <img src={package1} alt="package" />
                      </div>
                    </div>
                    <div className="icon-content">
                      <h3 className="h5 mb-3">Wide Assortment</h3>
                      <p>
                        Choose from 5000+ products across food, personal care,
                        household, bakery, veg and non-veg &amp; other
                        categories.
                      </p>
                    </div>
                  </div>
                </div>
              </Zoom>
            </div>
            <div className="col-md-3 col-sm-12 fade-zoom">
              <Zoom>
                <div className="shadow-effect">
                  <div className="wt-icon-box-wraper center p-a25 p-b50 m-b30 bdr-1 bdr-gray bdr-solid corner-radius step-icon-box bg-white v-icon-effect">
                    <div className="icon-lg m-b20">
                      <div className="mb-6">
                        <img src={gift} alt="gift" />
                      </div>
                    </div>
                    <div className="icon-content">
                      <h3 className="h5 mb-3">Best Prices &amp; Offers</h3>
                      <p>
                        Cheaper prices than your local supermarket, great
                        cashback offers to top it off. Get best pricess &amp;
                        offers.
                      </p>
                    </div>
                  </div>
                </div>
              </Zoom>
            </div>
            <div className="col-md-3 col-sm-12 fade-zoom">
              <Zoom>
                <div className="shadow-effect">
                  <div className="wt-icon-box-wraper center p-a25 p-b50 m-b30 bdr-1 bdr-gray bdr-solid corner-radius step-icon-box bg-white v-icon-effect">
                    <div className="icon-lg m-b20">
                      <div className="mb-6">
                        <img src={clock} alt="clock" />
                      </div>
                    </div>
                    <div className="icon-content">
                      <h3 className="h5 mb-3">10 minute grocery now</h3>
                      <p>
                        Get your order delivered to your doorstep at the
                        earliest from FreshCart pickup
                        <p> stores near you.</p>
                      </p>
                    </div>
                  </div>
                </div>
              </Zoom>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default FeaturesSection;
