import { useParams } from "react-router-dom";
import Hero from "../components/Hero";
import Menu from "../components/Menu";
import Rewards from "../components/Rewards";
import About from "../components/About";
import Footer from "../components/Footer";
import NotFound from "./NotFound";
import { sectionForPath } from "../routes";

// One page for "/", "/menu", "/rewards", "/about" and "/contact".
// Because it is the same page, the menu filters and search stay
// as they were when the customer jumps between these addresses.
export default function Home({ account, favorites, onAdd, onToggleFav, onJoin }) {
  const { section } = useParams(); // undefined on "/"

  // "/something-else" is not a page
  if (section && sectionForPath(`/${section}`) === null) {
    return <NotFound />;
  }

  return (
    <>
      <Hero />
      <Menu onAdd={onAdd} favorites={favorites} onToggleFav={onToggleFav} />
      <Rewards account={account} onJoin={onJoin} />
      <About />
      <Footer />
    </>
  );
}