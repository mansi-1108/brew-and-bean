import caramelMacchiato from "../assets/menu/caramel-macchiato.jfif";
import latte from "../assets/menu/latte.jfif";
import flatWhite from "../assets/menu/flat-white.jfif";
import icedAmericano from "../assets/menu/iced-americano.jfif";
import coldBrew from "../assets/menu/cold-brew.jfif";
import vanillaColdBrew from "../assets/menu/vanilla-cold-brew.jfif";
import mochaFrap from "../assets/menu/mocha-frappuccino.jfif";
import caramelFrap from "../assets/menu/caramel-frappuccino.jfif";
import croissant from "../assets/menu/croissant.jfif";
import muffin from "../assets/menu/muffin.jpg";

export const CATEGORIES = ["All", "Hot", "Cold", "Frappuccino", "Bakery"];

export const MENU = [
  { id: 1, name: "Caramel Macchiato", cat: "Hot", price: 406, img: caramelMacchiato, desc: "Espresso, steamed milk, vanilla and caramel drizzle." },
  { id: 2, name: "Caffè Latte", cat: "Hot", price: 345, img: latte, desc: "Rich espresso balanced with velvety steamed milk." },
  { id: 3, name: "Flat White", cat: "Hot", price: 325, img: flatWhite, desc: "Ristretto shots with silky microfoam." },
  { id: 4, name: "Iced Americano", cat: "Cold", price: 290, img: icedAmericano, desc: "Espresso shots topped with cold water over ice." },
  { id: 5, name: "Cold Brew", cat: "Cold", price: 365, img: coldBrew, desc: "Slow-steeped for 20 hours, smooth and bold." },
  { id: 6, name: "Vanilla Sweet Cream Cold Brew", cat: "Cold", price: 355, img: vanillaColdBrew, desc: "Cold brew finished with vanilla sweet cream." },
  { id: 7, name: "Mocha Frappuccino", cat: "Frappuccino", price: 405, img: mochaFrap, desc: "Coffee blended with mocha sauce, milk and ice." },
  { id: 8, name: "Caramel Frappuccino", cat: "Frappuccino", price: 360, img: caramelFrap, desc: "Buttery caramel blended with coffee and cream." },
  { id: 9, name: "Butter Croissant", cat: "Bakery", price: 160, img: croissant, desc: "Flaky, golden and baked fresh every morning." },
  { id: 10, name: "Blueberry Muffin", cat: "Bakery", price: 159, img: muffin, desc: "Soft muffin packed with juicy blueberries." },
];