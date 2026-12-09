
import React, { useContext } from "react";
import "./FoodItem.css";
import { assets } from "../../assets/frontend_assets/assets";
import { StoreContext } from "../../content/storeContext";
import { getRating, renderStars } from "../../utils/rating";

const FoodItem = ({ id, name, price, description, image, stock }) => {
  const { cartItems, addToCart, removeFromCart } =
    useContext(StoreContext);

  const rating = getRating(id);
  const remaining = Number(stock);
  const isLowStock =
    Number.isFinite(remaining) && remaining >= 0 && remaining <= 5;

  const imageSrc = image || assets.food_1;

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img
          className="food-item-image"
          src={imageSrc}
          alt={name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = assets.food_1;
          }}
        />

        {!cartItems[id] ? (
          <img
            className="add"
            onClick={() => addToCart(id)}
            src={assets.add_icon_white}
            alt="Add"
          />
        ) : (
          <div className="food-item-counter">
            <img
              onClick={() => removeFromCart(id)}
              src={assets.remove_icon_red}
              alt="Remove"
            />
            <p>{cartItems[id]}</p>
            <img
              onClick={() => addToCart(id)}
              src={assets.add_icon_green}
              alt="Add"
            />
          </div>
        )}
      </div>

      {isLowStock && (
        <p className={`food-item-stock-warning ${
          remaining === 0 ? "out-of-stock" : ""
        }`}>
          {remaining === 0
            ? `${name} is out of stock`
            : `Low stock: ${name} — ${remaining} remaining`}
        </p>
      )}

      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <span className="food-item-rating">
            {renderStars(rating)}{" "}
            <span>({rating.toFixed(1)})</span>
          </span>
        </div>

        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">Rs {price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
