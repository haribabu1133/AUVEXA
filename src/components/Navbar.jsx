
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown, GraduationCap } from "lucide-react";
import "./Navbar.css";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Academics", path: "/academics" },
  { name: "Campus & Facilities", path: "/facilities" },
  { name: "Student Life", path: "/student-life" },
  { name: "Admissions", path: "/admissions" },
  { name: "Discover", path: "/gallery" },
  { name: "Parents Corner", path: "/parents-corner" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <Link
        to="/"
        className="navbar-logo"
        onClick={() => setMenuOpen(false)}
        aria-label="Auvexa International School Home"
      >
        <span className="logo-mark">
          <GraduationCap size={27} strokeWidth={1.7} />
        </span>

        <span className="logo-name">
          AUVEXA
          <small>INTERNATIONAL SCHOOL</small>
        </span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </Link>
        ))}

        <Link
          to="/admissions"
          className="nav-apply"
          onClick={() => setMenuOpen(false)}
        >
          Apply Now <ChevronDown size={15} />
        </Link>
      </nav>
    </header>
  );
}
