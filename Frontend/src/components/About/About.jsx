import React from "react";
import "./About.css";
import aboutUsImage from "../../assets/frontend_assets/about us.jpg";

const About = () => {
  return (
    <section
      className="about-us"
      id="about"
      style={{ backgroundImage: `url(${aboutUsImage})` }}
    >
      <div className="about-us-overlay" />
      <div className="about-us-content">
        <h2>About Ugrachandi</h2>
        <p>
          Ugrachandi is here to bring delicious Nepali food to your doorstep.
          From traditional Newari Khaja to your favorite meals, we make it easy
          to enjoy fresh and tasty food. We care about good food, great taste,
          and making every order special for our customers.
        </p>
        <a className="about-us-button" href="#footer">
          LEARN MORE
        </a>
      </div>
    </section>
  );
};

export default About;
