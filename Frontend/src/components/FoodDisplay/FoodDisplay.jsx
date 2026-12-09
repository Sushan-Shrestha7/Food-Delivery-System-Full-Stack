
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import "./FoodDisplay.css";
import { StoreContext } from "../../content/storeContext";
import FoodItem from "../FoodItem/FoodItem";
import { imageMap } from "../../utils/imageMap";

const FoodDisplay = ({ category }) => {
  const { url, searchQuery } = useContext(StoreContext);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      setLoading(true);
      setLoadError("");
      try {
        const { data } = await axios.get(`${url}/api/products`, {
          signal: controller.signal,
        });

        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error("Failed to load products:", err);
          setLoadError(
            err.response?.data?.message ||
              err.message ||
              "Could not load food items.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchProducts();
    return () => controller.abort();
  }, [url]);

  const visibleItems = products.filter((item) => {
    const matchesCategory =
      category === "All" || item.category === category;

    const matchesSearch = item.name
      ?.toLowerCase()
      .includes(searchQuery.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>

      {loading ? (
        <p>Loading food items...</p>
      ) : loadError ? (
        <p role="alert">Could not load food items. {loadError}</p>
      ) : (
        <div className="food-display-list">
          {visibleItems.map((item) => (
            <FoodItem
              key={item.id}
              id={item.id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={
                imageMap[item.imageUrl] ||
                imageMap[item.imageUrl?.trim()]
              }
              stock={item.stock}
            />
          ))}
        </div>
      )}

      {!loading && visibleItems.length === 0 && (
        <p>No food items found.</p>
      )}
    </div>
  );
};

export default FoodDisplay;
