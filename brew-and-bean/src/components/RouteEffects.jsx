import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { sectionForPath, titleForPath } from "../routes";

// Does two small jobs whenever the address changes:
//  1. sets the browser tab title
//  2. scrolls: to the top of a new page, or to the section for /menu, /rewards...
export default function RouteEffects() {
  const { pathname, key } = useLocation();

  useEffect(() => {
    document.title = titleForPath(pathname);
  }, [pathname]);

  // "key" changes on every click, so tapping "Menu" again scrolls back to the menu
  useEffect(() => {
    const id = sectionForPath(pathname);

    if (!id) {
      window.scrollTo(0, 0);
      return;
    }

    const reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // short wait so the page is on screen before we scroll
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }, 60);

    return () => clearTimeout(timer);
  }, [pathname, key]);

  return null;
}