import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="notfound">
      <div className="nf-card">
        <div className="nf-cup">☕</div>
        <p className="nf-code">404</p>
        <h1>This page isn't on the menu</h1>
        <p className="nf-text">
          The address may be misspelled, or the page may have moved.
        </p>
        <div className="nf-actions">
          <Link to="/" className="btn btn-green">
            Back to home
          </Link>
          <Link to="/menu" className="btn btn-outline">
            See the menu
          </Link>
        </div>
      </div>
    </main>
  );
}