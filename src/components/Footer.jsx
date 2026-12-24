
import { Link } from "react-router-dom";
import {
  GraduationCap,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Camera,
  Users,
  Globe,
} from "lucide-react";
import "./Footer.css";

const exploreLinks = [
  { name: "About Our School", path: "/about" },
  { name: "Academics", path: "/academics" },
  { name: "Campus & Facilities", path: "/facilities" },
  { name: "Student Life", path: "/student-life" },
];

const quickLinks = [
  { name: "Admissions", path: "/admissions" },
  { name: "Photo Gallery", path: "/gallery" },
  { name: "Parents Corner", path: "/parents-corner" },
  { name: "Contact Us", path: "/contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-icon">
              <GraduationCap size={28} />
            </span>

            <span>
              AUVEXA
              <small>INTERNATIONAL SCHOOL</small>
            </span>
          </Link>

          <p>
            Inspiring Minds. Building Tomorrow.
            <br />
            Creating a learning environment where every child
            can discover, grow and shine.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="School photos">
              <Camera size={18} />
            </a>

            <a href="#" aria-label="School community">
              <Users size={18} />
            </a>

            <a href="#" aria-label="School website">
              <Globe size={18} />
            </a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>

          {exploreLinks.map((link) => (
            <Link key={link.path} to={link.path}>
              {link.name}
              <ArrowUpRight size={14} />
            </Link>
          ))}
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          {quickLinks.map((link) => (
            <Link key={link.path} to={link.path}>
              {link.name}
              <ArrowUpRight size={14} />
            </Link>
          ))}
        </div>

        <div className="footer-contact">
          <h3>Get in Touch</h3>

          <p>
            <MapPin size={18} />
            <span>[School Address]</span>
          </p>

          <p>
            <Phone size={18} />
            <span>[Phone Number]</span>
          </p>

          <p>
            <Mail size={18} />
            <span>[School Email]</span>
          </p>

          <Link to="/contact" className="footer-contact-link">
            Contact Our School <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Auvexa International School.
          All rights reserved.
        </p>

        <p>Designed for brighter futures.</p>
      </div>
    </footer>
  );
}
