
import {
  ArrowRight,
  BookOpen,
  Bus,
  Coffee,
  FlaskConical,
  HeartPulse,
  Monitor,
  ShieldCheck,
  ShowerHead,
  Trophy,
  Utensils,
  Droplets,
  Microscope,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Facilities.css";

const facilities = [
  {
    icon: <BookOpen />,
    number: "01",
    title: "Modern Library",
    category: "LEARNING",
    description:
      "A welcoming reading environment that encourages imagination, research and a lifelong love of books.",
  },
  {
    icon: <FlaskConical />,
    number: "02",
    title: "Physics Laboratory",
    category: "SCIENCE",
    description:
      "A space for exploring scientific principles through demonstrations, experiments and discovery.",
  },
  {
    icon: <Microscope />,
    number: "03",
    title: "Chemistry Laboratory",
    category: "SCIENCE",
    description:
      "An environment designed for practical chemistry learning and scientific investigation.",
  },
  {
    icon: <HeartPulse />,
    number: "04",
    title: "Biology Laboratory",
    category: "SCIENCE",
    description:
      "Opportunities to understand living systems, nature and the science of life.",
  },
  {
    icon: <Monitor />,
    number: "05",
    title: "Computer Science Lab",
    category: "TECHNOLOGY",
    description:
      "Supporting digital literacy, computational thinking and technology exploration.",
  },
  {
    icon: <Trophy />,
    number: "06",
    title: "Sports & Playground",
    category: "SPORTS",
    description:
      "Encouraging teamwork, movement, physical development and a spirit of participation.",
  },
  {
    icon: <Utensils />,
    number: "07",
    title: "Healthy Cafeteria",
    category: "WELLNESS",
    description:
      "A proposed space for nutritious food choices and healthy everyday eating habits.",
  },
  {
    icon: <HeartPulse />,
    number: "08",
    title: "Medical Room",
    category: "WELLNESS",
    description:
      "A designated space for student health support and basic first-aid arrangements.",
  },
  {
    icon: <ShowerHead />,
    number: "09",
    title: "Clean Restrooms",
    category: "HYGIENE",
    description:
      "Clean, accessible and well-maintained restroom facilities for students.",
  },
  {
    icon: <Droplets />,
    number: "10",
    title: "Drinking Water",
    category: "HYGIENE",
    description:
      "Convenient access to safe drinking water throughout the school day.",
  },
  {
    icon: <Bus />,
    number: "11",
    title: "School Transport",
    category: "TRANSPORT",
    description:
      "A proposed transport service focused on organised student travel.",
  },
  {
    icon: <ShieldCheck />,
    number: "12",
    title: "Campus Safety",
    category: "SAFETY",
    description:
      "A safe and supportive environment with attention to student wellbeing.",
  },
];

export default function Facilities() {
  return (
    <main className="facilities-page">
      <section className="facilities-hero">
        <div className="facilities-hero-image">
          <img
            src="https://images.unsplash.com/photo-1562774053-701939374585?w=1400&q=85"
            alt="School campus building"
          />
        </div>

        <div className="facilities-hero-content">
          <span className="facilities-eyebrow">
            OUR CAMPUS EXPERIENCE
          </span>

          <h1>
            Spaces That
            <br />
            <span>Inspire Growth.</span>
          </h1>

          <p>
            A great learning experience goes beyond the classroom.
            Discover the spaces and facilities envisioned to support
            curiosity, wellbeing and everyday discovery.
          </p>

          <Link to="/contact" className="facilities-hero-button">
            Enquire About Our Campus <ArrowRight size={18} />
          </Link>

          <span className="facilities-hero-caption">
            A PLACE TO LEARN. A SPACE TO THRIVE.
          </span>
        </div>
      </section>

      <section className="facilities-intro">
        <span className="facilities-eyebrow">THOUGHTFULLY PLANNED SPACES</span>
        <h2>
          Everything Has a Place
          <br />
          in a Child's Journey.
        </h2>
        <p>
          From science exploration to creative play, each facility
          represents an opportunity to learn something new and
          develop essential life skills.
        </p>
      </section>

      <section className="facilities-grid-section">
        <div className="facilities-grid-heading">
          <div>
            <span className="facilities-eyebrow">EXPLORE OUR FACILITIES</span>
            <h2>Designed for Every Discovery.</h2>
          </div>
          <span className="facilities-grid-count">12 AREAS TO EXPLORE</span>
        </div>

        <div className="facilities-grid">
          {facilities.map((facility) => (
            <article className="facility-card" key={facility.number}>
              <div className="facility-card-top">
                <span className="facility-number">{facility.number}</span>
                <span className="facility-icon">{facility.icon}</span>
              </div>

              <span className="facility-category">{facility.category}</span>

              <h3>{facility.title}</h3>

              <p>{facility.description}</p>

              <span className="facility-card-line"></span>
            </article>
          ))}
        </div>
      </section>

      <section className="facilities-closing">
        <div>
          <span className="facilities-eyebrow">COME EXPERIENCE AUVEXA</span>
          <h2>
            A School Environment
            <br />
            Worth Discovering.
          </h2>
          <p>Connect with us to learn more about our campus and facilities.</p>
        </div>

        <Link to="/contact">
          Contact Our School <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
