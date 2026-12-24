
import {
  ArrowRight,
  Camera,
  Images,
  Play,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Gallery.css";

const galleryItems = [
  {
    number: "01",
    title: "Learning Together",
    category: "CLASSROOM",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1000&q=85",
  },
  {
    number: "02",
    title: "Creative Minds",
    category: "ART & CREATIVITY",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900&q=85",
  },
  {
    number: "03",
    title: "A World of Books",
    category: "LIBRARY",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900&q=85",
  },
  {
    number: "04",
    title: "The Joy of Sports",
    category: "SPORTS",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900&q=85",
  },
  {
    number: "05",
    title: "Discovering Science",
    category: "EXPLORATION",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=900&q=85",
  },
  {
    number: "06",
    title: "Moments Together",
    category: "SCHOOL LIFE",
    image:
      "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?w=900&q=85",
  },
];

export default function Gallery() {
  return (
    <main className="gallery-page">
      {/* HERO */}

      <section className="gallery-hero">
        <div className="gallery-hero-content">
          <span className="gallery-eyebrow">
            THE AUVEXA EXPERIENCE
          </span>

          <h1>
            Every Picture
            <br />
            <span>Tells a Story.</span>
          </h1>

          <p>
            Explore the moments, experiences and discoveries
            that make school life meaningful. Every day brings
            something new to learn and remember.
          </p>

          <a href="#gallery-collection" className="gallery-hero-button">
            Explore Our Gallery <ArrowRight size={18} />
          </a>

          <div className="gallery-hero-note">
            <Camera size={18} />
            A COLLECTION OF LEARNING & LIFE
          </div>
        </div>

        <div className="gallery-hero-image">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1400&q=85"
            alt="Students learning in a classroom"
          />

          <div className="gallery-image-label">
            <span>BEYOND THE CLASSROOM</span>
            <strong>Little moments. Big memories.</strong>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="gallery-intro">
        <span className="gallery-eyebrow">
          A GLIMPSE INTO OUR WORLD
        </span>

        <h2>
          More Than Moments.
          <br />
          Memories That Inspire.
        </h2>

        <p>
          From creative discoveries to friendships and celebrations,
          explore the different experiences that shape a child's
          school journey.
        </p>
      </section>

      {/* GALLERY COLLECTION */}

      <section className="gallery-collection" id="gallery-collection">
        <div className="gallery-section-heading">
          <div>
            <span className="gallery-eyebrow">
              EXPLORE THE COLLECTION
            </span>
            <h2>Life Through Our Lens.</h2>
          </div>

          <span className="gallery-collection-count">
            <Images size={17} />
            06 MOMENTS
          </span>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <article className="gallery-card" key={item.number}>
              <div className="gallery-card-image">
                <img src={item.image} alt={item.title} />

                <span className="gallery-card-number">
                  {item.number}
                </span>

                <div className="gallery-card-overlay">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                  <div className="gallery-card-arrow">
                    <ArrowRight size={19} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CLOSING */}

      <section className="gallery-closing">
        <div className="gallery-closing-icon">
          <Sparkles size={28} />
        </div>

        <span className="gallery-eyebrow">
          EVERY CHILD HAS A STORY
        </span>

        <h2>
          The Best Stories
          <br />
          Are Still Being Written.
        </h2>

        <p>
          Come discover a place where every child gets
          the opportunity to learn, explore and shine.
        </p>

        <Link to="/admissions">
          Start Your Journey <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
