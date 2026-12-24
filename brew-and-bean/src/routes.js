// Page addresses (URLs) used by the app.
//
//   /            home page
//   /menu        home page, scrolled to the menu
//   /rewards     home page, scrolled to the rewards
//   /about       home page, scrolled to "Our Story"
//   /contact     home page, scrolled to the footer
//   /orders      My Orders
//   /stores      store locator (map)
//   /admin       admin dashboard
//   /login       sign in
//   /signup      create account
//   anything else -> "page not found"

// address word -> id of the section on the home page
export const SECTION_IDS = {
  menu: "menu",
  rewards: "rewards",
  about: "about",
  contact: "footer",
};

const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

// "/menu/" and "/menu" count as the same page
const clean = (pathname) => pathname.replace(/\/+$/, "") || "/";

// id of the home-page section for an address, or null
export const sectionForPath = (pathname) => {
  const word = clean(pathname).slice(1);
  return has(SECTION_IDS, word) ? SECTION_IDS[word] : null;
};

export const isHomePath = (pathname) =>
  clean(pathname) === "/" || sectionForPath(pathname) !== null;

export const isAuthPath = (pathname) =>
  ["/login", "/signup"].includes(clean(pathname));

// text shown in the browser tab
const TITLES = {
  "/": "Brew & Bean | Coffee House",
  "/menu": "Menu | Brew & Bean",
  "/rewards": "Rewards | Brew & Bean",
  "/about": "Our Story | Brew & Bean",
  "/contact": "Contact | Brew & Bean",
  "/orders": "My Orders | Brew & Bean",
  "/stores": "Our Stores | Brew & Bean",
  "/admin": "Admin | Brew & Bean",
  "/login": "Sign in | Brew & Bean",
  "/signup": "Create account | Brew & Bean",
};

export const titleForPath = (pathname) => {
  const p = clean(pathname);
  return has(TITLES, p) ? TITLES[p] : "Page not found | Brew & Bean";
};
