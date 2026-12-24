
import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import "./NotFound.css";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <span className="not-found-label">AUVEXA INTERNATIONAL SCHOOL</span>

      <h1>404</h1>

      <h2>Oops! Page not found.</h2>

      <p>
        The page you are looking for may have moved
        or does not exist.
      </p>

      <Link to="/" className="not-found-button">
        <Home size={18} />
        Back to Home
        <ArrowLeft size={17} />
      </Link>
    </main>
  );
}
