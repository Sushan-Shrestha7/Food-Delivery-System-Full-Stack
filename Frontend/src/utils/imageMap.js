import food_1 from "../assets/frontend_assets/food_1.png";
import food_2 from "../assets/frontend_assets/food_2.png";
import food_3 from "../assets/frontend_assets/food_3.png";
import food_4 from "../assets/frontend_assets/food_4.png";
import food_5 from "../assets/frontend_assets/food_5.png";
import food_6 from "../assets/frontend_assets/food_6.png";
import food_7 from "../assets/frontend_assets/food_7.png";
import food_8 from "../assets/frontend_assets/food_8.png";
import food_9 from "../assets/frontend_assets/food_9.png";
import food_10 from "../assets/frontend_assets/food_10.png";
import food_11 from "../assets/frontend_assets/food_11.png";
import food_12 from "../assets/frontend_assets/food_12.png";
import food_13 from "../assets/frontend_assets/food_13.png";
import food_14 from "../assets/frontend_assets/food_14.png";
import food_15 from "../assets/frontend_assets/food_15.png";
import food_16 from "../assets/frontend_assets/food_16.png";
import food_17 from "../assets/frontend_assets/food_17.png";
import food_18 from "../assets/frontend_assets/food_18.png";
import food_19 from "../assets/frontend_assets/food_19.png";
import food_20 from "../assets/frontend_assets/food_20.png";
import food_21 from "../assets/frontend_assets/food_21.png";
import food_22 from "../assets/frontend_assets/food_22.png";
import food_23 from "../assets/frontend_assets/food_23.png";
import food_24 from "../assets/frontend_assets/food_24.png";
import food_25 from "../assets/frontend_assets/food_25.png";
import food_26 from "../assets/frontend_assets/food_26.png";
import food_27 from "../assets/frontend_assets/food_27.png";
import food_28 from "../assets/frontend_assets/food_28.png";
import food_29 from "../assets/frontend_assets/food_29.png";
import food_30 from "../assets/frontend_assets/food_30.png";
import food_31 from "../assets/frontend_assets/food_31.png";
import food_32 from "../assets/frontend_assets/food_32.png";
import momo_1 from "../assets/frontend_assets/momo_1.png";
import jhol_momo from "../assets/frontend_assets/jhol_momo.png";
import fried_potato from "../assets/frontend_assets/fried potato.jpg";
import pork_meat from "../assets/frontend_assets/pork meat.jpg";
import fried_rice from "../assets/frontend_assets/fried rice.jpg";
import sel_roti from "../assets/frontend_assets/sel roti.png";
import fried_chicken from "../assets/frontend_assets/fried chicken.jpg";
import sakuwa from "../assets/frontend_assets/sakuwa.jpg";

const staticImageMap = {
  "food_1.png": food_1,
  "food_2.png": food_2,
  "food_3.png": food_3,
  "food_4.png": food_4,
  "food_5.png": food_5,
  "food_6.png": food_6,
  "food_7.png": food_7,
  "food_8.png": food_8,
  "food_9.png": food_9,
  "food_10.png": food_10,
  "food_11.png": food_11,
  "food_12.png": food_12,
  "food_13.png": food_13,
  "food_14.png": food_14,
  "food_15.png": food_15,
  "food_16.png": food_16,
  "food_17.png": food_17,
  "food_18.png": food_18,
  "food_19.png": food_19,
  "food_20.png": food_20,
  "food_21.png": food_21,
  "food_22.png": food_22,
  "food_23.png": food_23,
  "food_24.png": food_24,
  "food_25.png": food_25,
  "food_26.png": food_26,
  "food_27.png": food_27,
  "food_28.png": food_28,
  "food_29.png": food_29,
  "food_30.png": food_30,
  "food_31.png": food_31,
  "food_32.png": food_32,
  "momo_1.png": momo_1,
  "jhol_momo.png": jhol_momo,
  "fried potato.jpg": fried_potato,
  "pork meat.jpg": pork_meat,
  "fried rice.jpg": fried_rice,
  "sel roti.jpg": sel_roti,
  "sel roti.png": sel_roti,
  "fried chicken.jpg": fried_chicken,
  "sakuwa.jpg": sakuwa,
};

const BACKEND_URL = import.meta.env?.VITE_API_URL || "http://localhost:5000";

export const getImageUrl = (image) => {
  if (!image) return food_1;
  if (staticImageMap[image]) return staticImageMap[image];
  if (staticImageMap[`${image}.png`]) return staticImageMap[`${image}.png`];

  if (typeof image === "string") {
    if (
      image.startsWith("http://") ||
      image.startsWith("https://") ||
      image.startsWith("blob:") ||
      image.startsWith("data:")
    ) {
      return image;
    }
    const cleanPath = image.startsWith("/") ? image : `/${image}`;
    return `${BACKEND_URL}${cleanPath}`;
  }

  return image || food_1;
};

export const imageMap = new Proxy(staticImageMap, {
  get(target, prop) {
    if (typeof prop === "string") {
      if (prop in target) {
        return target[prop];
      }
      return getImageUrl(prop);
    }
    return target[prop];
  },
});
