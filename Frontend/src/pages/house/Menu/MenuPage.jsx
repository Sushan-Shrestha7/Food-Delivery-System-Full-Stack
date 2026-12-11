import React, { useState } from "react";
import Menu from "../../../components/ExploreMenu/menu";
import FoodDisplay from "../../../components/FoodDisplay/FoodDisplay";
import "./MenuPage.css";

const MenuPage = () => {
  const [category, setCategory] = useState("All");

  return (
    <main className="menu-page">
      <section className="menu-page-hero">
        <p>Ugrachandi Kitchen</p>
        <h1>Explore Our Menu</h1>
      </section>
      <Menu category={category} setcategory={setCategory} />
      <FoodDisplay category={category} />
    </main>
  );
};

export default MenuPage;
