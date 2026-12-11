import React from "react";
import "./AboutPage.css";
import aboutImage from "../../../assets/frontend_assets/about us.jpg";

const AboutPage = () => {
  return (
    <main className="about-page">
      <section className="about-page-hero">
        <div>
          <p>Our Story</p>
          <h1>Food that feels like home</h1>
        </div>
      </section>
      <section className="about-page-intro">
        <div className="about-page-image">
          <img src={aboutImage} alt="Ugrachandi restaurant" />
        </div>
        <div className="about-page-copy">
          <p className="section-kicker">About Ugrachandi</p>
          <h2>Fresh Nepali flavors, thoughtfully delivered</h2>
          <p>
            Ugrachandi brings the warmth of Nepali hospitality to every order.
            From traditional Newari favorites to modern comfort food, our
            kitchen serves fresh meals made with care in Banepa.
          </p>
          <p>
            Our mission is simple: make quality local food easy to enjoy,
            whether you are sharing a family meal or ordering for yourself.
          </p>
        </div>
      </section>
      <section className="about-values">
        <article><span>01</span><h3>Fresh Ingredients</h3><p>Prepared in small batches for dependable taste and quality.</p></article>
        <article><span>02</span><h3>Local Flavor</h3><p>Traditional recipes and regional favorites at the heart of our menu.</p></article>
        <article><span>03</span><h3>Reliable Delivery</h3><p>Comfortable, convenient service across Banepa and nearby areas.</p></article>
      </section>
    </main>
  );
};

export default AboutPage;
