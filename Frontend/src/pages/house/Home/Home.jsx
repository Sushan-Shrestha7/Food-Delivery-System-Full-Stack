import React from "react";
import "./Home.css";
import Header from "../../../components/Header/Header";
import sipu from "../../../assets/frontend_assets/sipu.jpg";
import momo from "../../../assets/frontend_assets/momo.png";
import momo1 from "../../../assets/frontend_assets/momo_1.png";
import sakuwa from "../../../assets/frontend_assets/sakuwa.jpg";
import friedRice from "../../../assets/frontend_assets/fried rice.jpg";
import friedChicken from "../../../assets/frontend_assets/fried chicken.jpg";
import food1 from "../../../assets/frontend_assets/food_1.png";
import food2 from "../../../assets/frontend_assets/food_2.png";
import food3 from "../../../assets/frontend_assets/food_3.png";
import food4 from "../../../assets/frontend_assets/food_4.png";
import food5 from "../../../assets/frontend_assets/food_5.png";
import food6 from "../../../assets/frontend_assets/food_6.png";

const Home = ({ language = "en" }) => {
  const np = language === "np";
  const text = {
    promoTitle: np ? "छिटो डेलिभरी, ताजा स्वाद" : "Fast Delivery, Fresh Flavor",
    promoText: np
      ? "उग्रचन्डीका प्रिय नेपाली परिकार घरमै आनन्द लिनुहोस्।"
      : "Enjoy Ugrachandi's favorite Nepali dishes in the comfort of your home.",
    signatureTitle: np ? "हाम्रो सिग्नेचर स्वाद" : "Our Signature Taste",
    signatureText: np
      ? "स्थानीय स्वाद, ताजा सामग्री र अत्यधिक प्रेमका साथ तयार गरिएको हाम्रो उत्कृष्ट नयाँरी र नेपाली खानाहरू।"
      : "Traditional Newari and Nepali favorites, prepared with fresh ingredients, local flavor and genuine care.",
    galleryTitle: np ? "हाम्रा स्वादिष्ट परिकारहरू" : "A Taste Worth Sharing",
    galleryText: np
      ? "प्रत्येक परिकारमा परम्परा, स्वाद र नयाँ अनुभव।"
      : "Discover comforting classics and fresh favorites made for every occasion.",
  };

  return (
    <div className="home-page">
      <Header />

      <section className="promo-section" id="promotions">
        <div className="promo-image">
          <img src={sipu} alt="Sipu Maicha traditional Newari dish" />
        </div>
        <div className="promo-content">
          <p className="promo-kicker">Traditional Newari Delicacy</p>
          <h2>Sipu Maicha | सिपु मैचा</h2>
          <p className="promo-description-en">
            Sipu Maicha is a traditional Newari delicacy, known for its distinctive taste and rich cultural heritage. Carefully prepared with traditional flavors, this special dish offers a unique and memorable culinary experience.
          </p>
          <p className="promo-description-np">
            सिपु मैचा मौलिक स्वाद र नेवारी संस्कृतिको पहिचान बोकेको एक विशेष परम्परागत परिकार हो। परम्परागत स्वाद र विधिमा तयार गरिने यस परिकारले हरेक गाँसमा फरक र विशेष स्वादको अनुभव गराउँछ।
          </p>
        </div>
      </section>

      <section className="signature-section" id="signature">
        <div className="signature-collage">
          <img src={momo} alt="Steamed momo" />
          <img src={momo1} alt="Jhol momo" />
          <img src={sakuwa} alt="Traditional grilled meat" />
          <img src={friedRice} alt="Fried rice" />
        </div>
        <div className="signature-content">
          <p className="home-section-kicker">{np ? "हाम्रो परिचय" : "Made With Pride"}</p>
          <h2>{text.signatureTitle}</h2>
          <p>{text.signatureText}</p>
          <a href="#food-gallery" className="home-outline-button">
            {np ? "पुरा मेनु हेर्नुहोस्" : "Explore"}
          </a>
        </div>
      </section>

      <section className="food-gallery" id="food-gallery">
        <div className="gallery-heading">
          <p className="home-section-kicker">{np ? "फोटो गलरी" : "Food Gallery"}</p>
          <h2>{text.galleryTitle}</h2>
          <p>{text.galleryText}</p>
        </div>
        <div className="gallery-grid">
          {[food1, food2, food3, food4, food5, food6].map((image, index) => (
            <figure key={index}>
              <img src={image} alt={`Ugrachandi featured dish ${index + 1}`} />
            </figure>
          ))}
        </div>
      </section>

      <section className="reviews-section" id="reviews">
        <div className="gallery-heading">
          <p className="home-section-kicker">{np ? "ग्राहकका अनुभव" : "Customer Reviews"}</p>
          <h2>{np ? "हाम्रा ग्राहकहरू के भन्छन्" : "Loved by our customers"}</h2>
        </div>
        <div className="review-grid">
          {(np
            ? [
                ["सान्ची श्रेष्ठ", "मोमोहरू साँच्चै ताजा र रसीला थिए। डेलिभरी पनि छिटो र प्याकिङ उत्कृष्ट थियो।"],
                ["आयुष्ना राई", "नयाँरी स्वाद र घरमै बसेर खाने सुविधा दुवै उत्कृष्ट। फेरि निश्चित ऑर्डर गर्नेछु।"],
                ["रमेश तामाङ", "किम्ची र ग्रिल गरिएको मासु धेरै स्वादिष्ट रहेछ। राम्रो सेवा र मूल्य।"],
              ]
            : [
                ["Sanchi Shrestha", "The momos were fresh, juicy and full of flavor. Delivery was quick and everything was neatly packed."],
                ["Ayushna Rai", "A wonderful mix of authentic Newari flavor and convenient delivery. I will definitely order again."],
                ["Ramesh Tamang", "The grilled meat and sides were delicious. Friendly service and excellent value for the quality."],
              ]
          ).map(([name, quote]) => (
            <article className="review-card" key={name}>
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p>"{quote}"</p>
              <h3>{name}</h3>
            </article>
          ))}
        </div>
      </section>
    </div>);
};

export default Home;
