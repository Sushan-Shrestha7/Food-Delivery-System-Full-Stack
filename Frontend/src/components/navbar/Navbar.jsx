import React, { useState, useContext, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./Navbar.css";
import { assets } from "../../assets/frontend_assets/assets";
import { StoreContext } from "../../content/storeContext";
import { imageMap } from "../../utils/imageMap";

const Navbar = ({ setShowLogin, language, setLanguage }) => {
  const [menu, setMenu] = useState("HOME");
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const profileRef = useRef(null);

  const {
    token,
    setToken,
    isAdmin,
    cartItems,
    clearCart,
    url,
    searchQuery,
    setSearchQuery,
  } = useContext(StoreContext);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${url}/api/products`);
        setAllProducts(res.data);
      } catch (err) {
        console.error("Failed to load products for search", err);
      }};
    fetchProducts();
  }, [url]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!showProfileMenu) return;

    const closeOnOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setShowProfileMenu(false);
      }
    };

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("touchstart", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("touchstart", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [showProfileMenu]);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    clearCart();
    setShowProfileMenu(false);
    navigate("/");
  };

  const hasCartItems = Object.values(cartItems).some((qty) => qty > 0);

  const scrollToSection = (sectionId, menuName) => {
    setMenu(menuName);
    if (location.pathname !== "/menu" && sectionId === "food-display") {
      navigate("/menu");
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => {
    setMenu("HOME");
    if (window.location.pathname !== "/") {
      navigate("/");
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }};

  const handleSearchIconClick = () => {
    setShowSearch((prev) => !prev);
    if (showSearch) {
      setSearchQuery("");
    }};

  const searchResults =
    searchQuery && searchQuery.trim() !== ""
      ? allProducts.filter((item) =>
        item.name.toLowerCase().startsWith(searchQuery.toLowerCase()),
      )
      : [];

  return (
    <div className="navbar">
      <Link to="/">
        <img src={assets.logo} alt="Logo" className="navbar-logo" />
      </Link>

      <button
        type="button"
        className={`navbar-menu-toggle ${mobileOpen ? "open" : ""}`}
        aria-label="Toggle navigation"
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      <ul className={`navbar-links ${mobileOpen ? "mobile-open" : ""}`}>
        <li>
          <NavLink to="/" end>Home</NavLink>
        </li>
        <li>
          <NavLink to="/menu" onClick={() => setMenu("MENU")}>Menu</NavLink>
        </li>
        <li>
          <NavLink to="/about" onClick={() => setMenu("ABOUT")}>About Us</NavLink>
        </li>
        <li>
          <NavLink to="/contact" onClick={() => setMenu("CONTACT")}>Contact</NavLink>
        </li>
        {isAdmin && (
          <li>
            <NavLink
              to="/admin/add-item"
              onClick={() => setMenu("ADMIN")}
            >
              Add Item
            </NavLink>
          </li>)}
      </ul>

      <div className="navbar-right">
        {isAdmin && (
          <button
            className="navbar-admin-btn"
            onClick={() => {
              setMenu("ADMIN");
              navigate("/admin/add-item");
            }}
            title="Admin - Add and Manage Items"
          >
            + Add Item
          </button>)}

        <div className="navbar-search-wrapper">
          {showSearch && (
            <>
              <input
                type="text"
                className="navbar-search-input"
                placeholder="Search dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              {searchQuery.trim() !== "" && (
                <div className="search-results-dropdown">
                  {searchResults.length > 0 ? (
                    searchResults.map((item) => (
                      <div
                        key={item.id}
                        className="search-result-item"
                        onClick={() => {
                          setSearchQuery("");
                          setShowSearch(false);
                          scrollToSection("food-display", "MENU");
                        }}
                      >
                        <img
                          src={imageMap[item.imageUrl] || assets.food_1}
                          alt={item.name}
                          onError={(e) => {
                            if (e.currentTarget.src !== assets.food_1) {
                              e.currentTarget.src = assets.food_1;
                            }}}
                        />
                        <div className="search-result-info">
                          <p className="search-result-name">{item.name}</p>
                          <p className="search-result-price">Rs{item.price}</p>
                        </div></div>
                    ))
                  ) : (
                    <p className="search-no-results">No dishes found</p>
                  )}
                </div>)}
            </>
          )}
          <img
            src={assets.search_icon}
            alt="Search"
            className="navbar-icon"
            onClick={handleSearchIconClick}
          />
        </div>

        <Link to="/cart" className="navbar-search-icon">
          <img src={assets.basket_icon} alt="Basket" className="navbar-icon" />
          {hasCartItems && <div className="dot"></div>}
        </Link>

        {!token ? (
          <button className="navbar-sign-in" onClick={() => setShowLogin(true)}>
            Sign In
          </button>) : (
          <div className="navbar-profile" ref={profileRef}>
            <img
              src={assets.profile_icon}
              alt="Profile"
              className="navbar-profile-icon"
              role="button"
              tabIndex={0}
              aria-expanded={showProfileMenu}
              aria-haspopup="menu"
              onClick={() => setShowProfileMenu((prev) => !prev)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setShowProfileMenu((prev) => !prev);
                }
              }}
            />
            {showProfileMenu && (
              <ul className="navbar-profile-dropdown" role="menu">
                {isAdmin && (
                  <>
                    <li
                      role="menuitem"
                      onClick={() => {
                        setShowProfileMenu(false);
                        navigate("/admin/add-item");
                      }}
                    >
                      <span style={{ fontSize: "16px" }}>⚙️</span>
                      <p>Admin Items</p>
                    </li>
                    <hr />
                  </>
                )}
                <li
                  role="menuitem"
                  onClick={() => {
                    setShowProfileMenu(false);
                    navigate("/orders");
                  }}
                >
                  <img src={assets.bag_icon} alt="Orders" />
                  <p>Orders</p>
                </li>
                <hr />
                <li role="menuitem" onClick={logout}>
                  <img src={assets.logout_icon} alt="Logout" />
                  <p>Logout</p>
                </li></ul>
            )}
          </div>)}
      </div></div>
  );
};

export default Navbar;
