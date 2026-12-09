import React, { useCallback, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./PlaceOrder.css";
import { StoreContext } from "../../../../content/storeContext";
import BanepaLocationPicker from "./BanepaLocationPicker";

const NEPAL_PROVINCES = [
  "Koshi",
  "Madhesh",
  "Bagmati",
  "Gandaki",
  "Lumbini",
  "Karnali",
  "Sudurpashchim",
];

const PlaceOrder = () => {
  const { url, token, user } = useContext(StoreContext);
  const navigate = useNavigate();

  const [data, setData] = useState(() => {
    try {
      const cached = localStorage.getItem(`delivery_address_${user?.email || "default"}`);
      if (cached) {
        const parsed = JSON.parse(cached);
        return {
          line1: parsed.line1 || "",
          line2: parsed.line2 || "",
          district: parsed.city || parsed.district || "",
          province: parsed.state || parsed.province || "Bagmati",
          landmark: parsed.landmark || "",
          phone: parsed.phone || "",
        };
      }
    } catch (_e) {
      // ignore
    }
    return {
      line1: "",
      line2: "",
      district: "",
      province: "Bagmati",
      landmark: "",
      phone: "",
    };
  });

  const [hasSavedAddress, setHasSavedAddress] = useState(() => {
    try {
      const cached = localStorage.getItem(`delivery_address_${user?.email || "default"}`);
      if (cached) {
        const parsed = JSON.parse(cached);
        return Boolean(parsed.line1 && parsed.phone);
      }
    } catch (_e) {
      // ignore
    }
    return false;
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [cartTotal, setCartTotal] = useState(0);
  const [cartLoading, setCartLoading] = useState(true);

  // Fetch last used order address from backend for the logged-in user
  useEffect(() => {
    const fetchLastAddress = async () => {
      if (!token) return;
      try {
        const res = await axios.get(`${url}/api/orders/last-address`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data?.address) {
          const addr = res.data.address;
          setData((prev) => ({
            line1: addr.line1 || prev.line1,
            line2: addr.line2 || prev.line2,
            district: addr.city || addr.district || prev.district,
            province: addr.state || addr.province || prev.province || "Bagmati",
            landmark: addr.landmark || prev.landmark,
            phone: addr.phone || prev.phone,
          }));
          setHasSavedAddress(true);
          try {
            localStorage.setItem(
              `delivery_address_${user?.email || "default"}`,
              JSON.stringify(addr)
            );
          } catch (_e) {}
        }
      } catch (err) {
        console.warn("Could not fetch last address:", err);
      }
    };
    fetchLastAddress();
  }, [url, token, user?.email]);

  useEffect(() => {
    const fetchCart = async () => {
      if (!token) return;
      try {
        const res = await axios.get(`${url}/api/cart`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCartTotal(res.data.total || 0);
      } catch (err) {
        console.error("Failed to load cart totals", err);
      } finally {
        setCartLoading(false);
      }
    };
    fetchCart();
  }, [url, token]);

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleClearAddress = () => {
    setData({
      line1: "",
      line2: "",
      district: "",
      province: "Bagmati",
      landmark: "",
      phone: "",
    });
    setHasSavedAddress(false);
    try {
      localStorage.removeItem(`delivery_address_${user?.email || "default"}`);
    } catch (_e) {}
  };

  const onMapLocationSelect = useCallback(
    ({ line1, line2, district, province }) => {
      setData((prev) => ({
        ...prev,
        line1: line1 ?? prev.line1,
        line2: line2 ?? prev.line2,
        district: district ?? prev.district,
        province: province ?? prev.province,
      }));
    },
    []
  );

  const isValidNepaliPhone = (phone) => /^(97|98)\d{8}$/.test(phone);

  const deliveryFee = cartTotal === 0 ? 0 : 50;
  const grandTotal = cartTotal === 0 ? 0 : cartTotal + deliveryFee;

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setError("");
    setSuccessMessage("");

    if (!isValidNepaliPhone(data.phone)) {
      setError("Please enter a valid Nepali mobile number (e.g. 98XXXXXXXX)");
      return;
    }

    const deliveryAddress = {
      line1: data.line1,
      line2: data.line2 || undefined,
      city: data.district,
      state: data.province,
      postalCode: "00000",
      country: "Nepal",
      phone: data.phone,
      landmark: data.landmark || undefined,
    };

    // Cache to localStorage for fast pre-filling next time
    try {
      localStorage.setItem(
        `delivery_address_${user?.email || "default"}`,
        JSON.stringify(deliveryAddress)
      );
    } catch (_e) {}

    setLoading(true);

    try {
      // All payment methods (including eSewa) use the same order placement flow
      const payload = { deliveryAddress, paymentMethod };
      const res = await axios.post(`${url}/api/orders/place`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setSuccessMessage("🎉 Order placed successfully! Redirecting...");
      setTimeout(() => {
        navigate("/orders", { state: { order: res.data.order } });
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to place order");
      setLoading(false);
    }
  };

  const currentAddressLabel = data.line1
    ? `${data.line1}${data.line2 ? `, ${data.line2}` : ""}`
    : "";

  return (
    <form className="place-order" onSubmit={onSubmitHandler}>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>

        {error && <p className="error-text">{error}</p>}
        {successMessage && <p className="success-text">{successMessage}</p>}

        {hasSavedAddress && (
          <div className="saved-address-pill">
            <div className="saved-address-text">
              <span className="saved-address-badge">Auto-filled</span>
              <span>
                Using previous address {user?.email ? `for ${user.email}` : ""}
              </span>
            </div>
            <button
              type="button"
              className="clear-address-btn"
              onClick={handleClearAddress}
              title="Click to enter a different address"
            >
              Reset / New Address
            </button>
          </div>
        )}

        <BanepaLocationPicker
          onLocationSelect={onMapLocationSelect}
          initialAddress={currentAddressLabel}
        />

        <input
          name="line1"
          onChange={onChangeHandler}
          value={data.line1}
          type="text"
          placeholder="Tole / Street address"
          required
        />
        <input
          name="line2"
          onChange={onChangeHandler}
          value={data.line2}
          type="text"
          placeholder="Ward no. / Area (optional)"
        />

        <div className="multi-fields">
          <input
            name="district"
            onChange={onChangeHandler}
            value={data.district}
            type="text"
            placeholder="District (e.g. Kavre)"
            required
          />
          <select
            name="province"
            value={data.province}
            onChange={onChangeHandler}
            className="payment-method"
          >
            {NEPAL_PROVINCES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <input
          name="landmark"
          onChange={onChangeHandler}
          value={data.landmark}
          type="text"
          placeholder="Nearby landmark (optional)"
        />

        <input
          name="phone"
          onChange={onChangeHandler}
          value={data.phone}
          type="tel"
          placeholder="98XXXXXXXX"
          maxLength={10}
          required
        />

        <select
          className="payment-method"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="cod">💵 Cash on Delivery</option>
          <option value="esewa">🟢 eSewa (Digital Wallet)</option>
          <option value="card">💳 Card</option>
          <option value="wallet">👛 Wallet</option>
        </select>


      </div>

      <div className="place-order-right">
        <div className="cart-totals">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-totals-details">
              <p>Subtotal</p>
              <p>{cartLoading ? "..." : `Rs${cartTotal}`}</p>
            </div>
            <hr />
            <div className="cart-totals-details">
              <p>Delivery Fee</p>
              <p>{cartLoading ? "..." : `Rs${deliveryFee}`}</p>
            </div>
            <hr />
            <div className="cart-totals-details">
              <b>Total</b>
              <b>{cartLoading ? "..." : `Rs${grandTotal}`}</b>
            </div>
          </div>
          <button
            type="submit"
            id="place-order-submit-btn"
            disabled={loading || cartLoading}
          >
            {loading ? "PLACING ORDER..." : "PLACE ORDER"}
          </button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
