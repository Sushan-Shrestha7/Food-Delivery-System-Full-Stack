import basket_icon from "./basket_icon.png";
import logo from "./logo.png";
import header_img from "./header_img.png";
import search_icon from "./search_icon.png";

import menu_1 from "./menu_1.png";
import menu_2 from "./menu_2.png";
import menu_3 from "./menu_3.png";
import menu_4 from "./menu_4.png";
import menu_5 from "./menu_5.png";
import menu_6 from "./menu_6.png";
import menu_7 from "./menu_7.png";
import menu_8 from "./menu_8.png";

import eye_icon from "./eye_icon.png";
import eye_off_icon from "./eye_off_icon.png";

import add_icon_white from "./add_icon_white.png";
import add_icon_green from "./add_icon_green.png";
import remove_icon_red from "./remove_icon_red.png";

import app_store from "./app_store.png";
import play_store from "./play_store.png";

import linkedin_icon from "./linkedin_icon.png";
import facebook_icon from "./facebook_icon.png";
import twitter_icon from "./twitter_icon.png";

import cross_icon from "./cross_icon.png";
import selector_icon from "./selector_icon.png";
import rating_starts from "./rating_starts.png";

import profile_icon from "./profile_icon.png";
import bag_icon from "./bag_icon.png";
import logout_icon from "./logout_icon.png";
import parcel_icon from "./parcel_icon.png";
import bell_icon from "./bell_icon.png";

import momo_1 from "./momo_1.png";
import sakuwa from "./sakuwa.jpg";
import rice from "./fried rice.jpg";
import fried_potato from "./fried potato.jpg";
import pork_meat from "./pork meat.jpg";
import sel_roti from "./sel roti.png";
import fried_chicken from "./fried chicken.jpg";

export const assets = {
  logo,
  basket_icon,
  header_img,
  search_icon,
  rating_starts,
  add_icon_green,
  add_icon_white,
  remove_icon_red,
  app_store,
  play_store,
  linkedin_icon,
  facebook_icon,
  twitter_icon,
  cross_icon,
  selector_icon,
  profile_icon,
  logout_icon,
  bag_icon,
  parcel_icon,
  eye_icon,
  eye_off_icon,
  bell_icon,
};

export const menu_list = [
  {
    menu_name: "Momo",
    menu_image: momo_1,
  },
  {
    menu_name: "Meat",
    menu_image: sakuwa,
  },
  {
    menu_name: "Rice",
    menu_image: rice,
  },
  {
    menu_name: "Rolls",
    menu_image: sel_roti,
  },
  {
    menu_name: "Sandwich",
    menu_image: menu_4,
  },
  {
    menu_name: "Pure Veg",
    menu_image: fried_potato,
  },
  {
    menu_name: "Noodles",
    menu_image: menu_8,
  },
];

export const food_list = [
  {
    _id: "1",
    name: "Fried Potato",
    image: fried_potato,
    price: 150,
    description:
      "Crispy fried potatoes seasoned with traditional Nepali spices.",
    category: "Noodles",
  },
  {
    _id: "2",
    name: "Pork Meat",
    image: pork_meat,
    price: 350,
    description:
      "Tender pork meat cooked with authentic Nepali spices and herbs.",
    category: "Meat",
  },
  {
    _id: "3",
    name: "Fried Rice",
    image: rice,
    price: 180,
    description:
      "Delicious stir-fried rice mixed with fresh vegetables and flavorful seasonings.",
    category: "Rice",
  },
  {
    _id: "4",
    name: "Sel Roti",
    image: sel_roti,
    price: 50,
    description:
      "Traditional homemade Nepali rice bread with a crispy outside and soft inside.",
    category: "Rolls",
  },
  {
    _id: "5",
    name: "Fried Chicken",
    image: fried_chicken,
    price: 300,
    description:
      "Juicy chicken pieces fried until golden and crispy with delicious spices.",
    category: "Meat",
  },
  {
    _id: "6",
    name: "Sakuwa",
    image: sakuwa,
    price: 350,
    description:
      "Traditional Nepali-style marinated meat grilled to perfection with a smoky, spicy flavor.",
    category: "Meat",
  },
];
