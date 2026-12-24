
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Heart,
  Sparkles,
} from "lucide-react";
import "./Home.css";

export default function Home() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-hero-content">
          <span className="home-eyebrow">
            <span className="home-eyebrow-line"></span>
            WELCOME TO AUVEXA
          </span>

          <h1>
            A Place Where
            <br />
            <span>Bright Futures</span>
            Begin.
          </h1>

          <p className="home-hero-description">
            Inspiring Minds. Building Tomorrow.
            <br />
            Discover a world of learning, creativity and endless possibilities.
          </p>

          <div className="home-hero-actions">
            <Link to="/about" className="home-primary-button">
              Explore Our School <ArrowRight size={18} />
            </Link>

            <Link to="/admissions" className="home-secondary-button">
              Apply Now <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="home-hero-note">
            <span><GraduationCap size={19} /></span>
            Learning today. Leading tomorrow.
          </div>
        </div>

        <div className="home-hero-visual">
          <div className="home-image-frame">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1400&q=85"
              alt="Children learning together in a classroom"
            />
          </div>

          <div className="home-image-label">
            <span className="home-label-icon">
              <Heart size={20} />
            </span>
            <span>
              <strong>A brighter beginning</strong>
              <small>Every child. Every possibility.</small>
            </span>
          </div>

          <div className="home-decoration home-decoration-one"></div>
          <div className="home-decoration home-decoration-two"></div>
        </div>
      </section>

      <section className="home-intro">
        <div className="home-intro-heading">
          <span className="home-section-eyebrow">THE AUVEXA EXPERIENCE</span>
          <h2>
            More Than a School.
            <br />
            <span>A Place to Become.</span>
          </h2>
        </div>

        <p>
          We believe education is about more than textbooks and classrooms.
          It is about nurturing curiosity, building confidence and helping
          every student discover their unique potential.
        </p>
      </section>

      <section className="home-pillars">
        <article className="home-pillar-card">
          <span className="home-pillar-icon"><BookOpen size={25} /></span>
          <h3>Meaningful Learning</h3>
          <p>Encouraging curiosity, understanding and a lifelong love of learning.</p>
        </article>

        <article className="home-pillar-card">
          <span className="home-pillar-icon"><Sparkles size={25} /></span>
          <h3>Creative Thinking</h3>
          <p>Giving young minds the confidence to imagine, explore and create.</p>
        </article>

        <article className="home-pillar-card">
          <span className="home-pillar-icon"><Heart size={25} /></span>
          <h3>Character & Care</h3>
          <p>Building kindness, respect and responsibility in every student.</p>
        </article>
      </section>

      <section className="home-discover">
        <div>
          <span className="home-section-eyebrow">TAKE THE FIRST STEP</span>
          <h2>Come Discover the Auvexa Difference.</h2>
          <p>Explore our school and take the first step towards a bright future.</p>
        </div>

        <Link to="/admissions" className="home-discover-button">
          Discover Admissions <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
