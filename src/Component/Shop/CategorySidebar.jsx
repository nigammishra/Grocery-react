import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import assortment from "../../images/assortment-citrus-fruits.png";

const dropdownData = [
  {
    title: "Dairy, Bread & Eggs",
    items: [
      "Milk",
      "Milk Drinks",
      "Curd & Yogurt",
      "Eggs",
      "Bread",
      "Buns & Bakery",
      "Butter & More",
      "Cheese",
      "Paneer & Tofu",
      "Cream & Whitener",
      "Condensed Milk",
      "Vegan Drinks",
    ],
  },
  {
    title: "Snacks & Munchies",
    items: [
      "Chips & Crisps",
      "Nachos",
      "Popcorn",
      "Bhujia & Mixtures",
      "Namkeen Snacks",
      "Healthy Snacks",
      "Cakes & Rolls",
      "Energy Bars",
      "Papad & Fryums",
      "Rusks & Wafers",
    ],
  },
  {
    title: "Fruits & Vegetables",
    items: [
      "Fresh Vegetables",
      "Herbs & Seasonings",
      "Fresh Fruits",
      "Organic Fruits & Vegetables",
      "Cuts & Sprouts",
      "Exotic Fruits & Veggies",
      "Flower Bouquets, Bunches",
    ],
  },
  {
    title: "Cold Drinks & Juices",
    items: [
      "Soft Drinks",
      "Fruit Juices",
      "Coldpress",
      "Energy Drinks",
      "Water & Ice Cubes",
      "Soda & Mixers",
      "Concentrates & Syrups",
      "Detox & Energy Drinks",
      "Juice Collection",
    ],
  },
];

const CategorySidebar = () => {
  const [openDropdowns, setOpenDropdowns] = useState([]);
  const toggleDropdown = (index) => {
    if (openDropdowns.includes(index)) {
      setOpenDropdowns(openDropdowns.filter((item) => item !== index));
    } else {
      setOpenDropdowns([...openDropdowns, index]);
    }
  };
  return (
    <>
      <h5 className="mb-3 mt-8">Categories</h5>
      <div className="col-md-3">
        {dropdownData.map((dropdown, index) => (
          <ul className="nav flex-column" key={index}>
            <li className="nav-item">
              <Link
                className="nav-link"
                to={`/category/${dropdown.title}`}
                onClick={() => toggleDropdown(index)}
                aria-expanded={openDropdowns.includes(index) ? "true" : "false"}
                aria-controls={`categoryFlush${index + 1}`}
              >
                {dropdown.title} <i className="fa fa-chevron-down" />
              </Link>
              <div
                className={`collapse ${
                  openDropdowns.includes(index) ? "show" : ""
                }`}
                id={`categoryFlush${index + 1}`}
              >
                <div>
                  <ul className="nav flex-column ms-3">
                    {dropdown.items.map((item, itemIndex) => (
                      <li className="nav-item" key={itemIndex}>
                        <Link className="nav-link" to={`/category/${item}`}>
                          {item}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          </ul>
        ))}
        <div className="py-4">
          <h5 className="mb-3">Stores</h5>
          <div className="my-4">
            <input
              type="search"
              className="form-control"
              placeholder="Search by store"
            />
          </div>
          <div className="form-check mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              defaultValue
              id="eGrocery"
              defaultChecked
            />
            <label className="form-check-label" htmlFor="eGrocery">
              E-Grocery
            </label>
          </div>

          <div className="form-check mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              defaultValue
              id="DealShare"
            />
            <label className="form-check-label" htmlFor="DealShare">
              DealShare
            </label>
          </div>

          <div className="form-check mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              defaultValue
              id="Dmart"
            />
            <label className="form-check-label" htmlFor="Dmart">
              DMart
            </label>
          </div>

          <div className="form-check mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              defaultValue
              id="Blinkit"
            />
            <label className="form-check-label" htmlFor="Blinkit">
              Blinkit
            </label>
          </div>

          <div className="form-check mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              defaultValue
              id="BigBasket"
            />
            <label className="form-check-label" htmlFor="BigBasket">
              BigBasket
            </label>
          </div>

          <div className="form-check mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              defaultValue
              id="StoreFront"
            />
            <label className="form-check-label" htmlFor="StoreFront">
              StoreFront
            </label>
          </div>

          <div className="form-check mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              defaultValue
              id="Spencers"
            />
            <label className="form-check-label" htmlFor="Spencers">
              Spencers
            </label>
          </div>

          <div className="form-check mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              defaultValue
              id="onlineGrocery"
            />
            <label className="form-check-label" htmlFor="onlineGrocery">
              Online Grocery
            </label>
          </div>
        </div>

        <div className="py-4">
          <h5 className="mb-3">Price</h5>
          <div>
            <div id="priceRange" className="mb-3" />
            <small className="text-muted">Price:</small>{" "}
            <span id="priceRange-value" className="small" />
          </div>
        </div>

        <div className="py-4">
          <h5 className="mb-3">Rating</h5>
          <div>
            <div className="form-check mb-2">
              <input
                className="form-check-input"
                type="checkbox"
                defaultValue
                id="ratingFive"
              />
              <label className="form-check-label" htmlFor="ratingFive">
                <i className="bi bi-star-fill text-warning" />
                <i className="bi bi-star-fill text-warning " />
                <i className="bi bi-star-fill text-warning " />
                <i className="bi bi-star-fill text-warning " />
                <i className="bi bi-star-fill text-warning " />
              </label>
            </div>

            <div className="form-check mb-2">
              <input
                className="form-check-input"
                type="checkbox"
                defaultValue
                id="ratingFour"
                defaultChecked
              />
              <label className="form-check-label" htmlFor="ratingFour">
                <i className="bi bi-star-fill text-warning" />
                <i className="bi bi-star-fill text-warning " />
                <i className="bi bi-star-fill text-warning " />
                <i className="bi bi-star-fill text-warning " />
                <i className="bi bi-star text-warning" />
              </label>
            </div>

            <div className="form-check mb-2">
              <input
                className="form-check-input"
                type="checkbox"
                defaultValue
                id="ratingThree"
              />
              <label className="form-check-label" htmlFor="ratingThree">
                <i className="bi bi-star-fill text-warning" />
                <i className="bi bi-star-fill text-warning " />
                <i className="bi bi-star-fill text-warning " />
                <i className="bi bi-star text-warning" />
                <i className="bi bi-star text-warning" />
              </label>
            </div>

            <div className="form-check mb-2">
              <input
                className="form-check-input"
                type="checkbox"
                defaultValue
                id="ratingTwo"
              />
              <label className="form-check-label" htmlFor="ratingTwo">
                <i className="bi bi-star-fill text-warning" />
                <i className="bi bi-star-fill text-warning" />
                <i className="bi bi-star text-warning" />
                <i className="bi bi-star text-warning" />
                <i className="bi bi-star text-warning" />
              </label>
            </div>

            <div className="form-check mb-2">
              <input
                className="form-check-input"
                type="checkbox"
                defaultValue
                id="ratingOne"
              />
              <label className="form-check-label" htmlFor="ratingOne">
                <i className="bi bi-star-fill text-warning" />
                <i className="bi bi-star text-warning" />
                <i className="bi bi-star text-warning" />
                <i className="bi bi-star text-warning" />
                <i className="bi bi-star text-warning" />
              </label>
            </div>
          </div>
        </div>
        <div className="py-4">
          <div className="position-absolute p-5 py-8">
            <h3 className="mb-0">Fresh Fruits </h3>
            <p>Get Upto 25% Off</p>
            <Link to="#" className="btn btn-dark">
              Shop Now
              <i className="feather-icon icon-arrow-right ms-1" />
            </Link>
          </div>
          <img
            src={assortment}
            alt="assortment"
            className="img-fluid rounded-3"
          />
        </div>
      </div>
    </>
  );
};

export default CategorySidebar;
