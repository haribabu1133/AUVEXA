
import {
  ArrowRight,
  BookOpen,
  Compass,
  Heart,
  Lightbulb,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./About.css";

const values = [
  {
    icon: <Heart size={25} />,
    title: "Strong Character",
    description: "Encouraging kindness, honesty, respect and responsibility.",
  },
  {
    icon: <BookOpen size={25} />,
    title: "Academic Growth",
    description: "Building knowledge through meaningful learning experiences.",
  },
  {
    icon: <Lightbulb size={25} />,
    title: "Creative Thinking",
    description: "Inspiring students to question, imagine and discover.",
  },
  {
    icon: <Compass size={25} />,
    title: "Future Readiness",
    description: "Developing confidence and skills for a changing world.",
  },
];

export default function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-eyebrow">GET TO KNOW AUVEXA</span>
          <h1>
            Education With
            <br />
            <span>Purpose & Possibility.</span>
          </h1>
          <p>
            Every child has a unique story waiting to unfold.
            We create opportunities for young minds to learn,
            grow and discover what they can become.
          </p>
          <Link to="/academics" className="about-hero-link">
            Explore Our Approach <ArrowRight size={18} />
          </Link>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=85"
            alt="Students learning together in a classroom"
          />
          <div className="about-image-caption">
            <span>01</span>
            <p>A journey of learning begins here.</p>
          </div>
        </div>
      </section>

      <section className="about-story">
        <div className="about-story-label">
          <span>OUR STORY</span>
          <div></div>
          <span>01 / 04</span>
        </div>

        <div className="about-story-content">
          <h2>
            A learning environment where
            <span> every possibility matters.</span>
          </h2>
          <p>
            At Auvexa International School, we believe that education
            should nurture the whole child. Learning is not limited
            to lessons and examinations. It also happens through
            exploration, creativity, friendships and everyday discoveries.
          </p>
          <p>
            Our educational vision is centred on helping students
            develop knowledge, confidence, compassion and a lifelong
            curiosity about the world around them.
          </p>
        </div>
      </section>

      <section className="about-vision">
        <div className="about-vision-image">
          <img
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1000&q=85"
            alt="Students participating in a classroom activity"
          />
        </div>

        <div className="about-vision-content">
          <span className="about-eyebrow">WHAT GUIDES US</span>

          <div className="about-vision-block">
            <span className="about-round-icon"><Target size={23} /></span>
            <div>
              <h3>Our Vision</h3>
              <p>
                To inspire confident, compassionate and curious learners
                who are prepared to contribute positively to tomorrow's world.
              </p>
            </div>
          </div>

          <div className="about-vision-block">
            <span className="about-round-icon"><Compass size={23} /></span>
            <div>
              <h3>Our Mission</h3>
              <p>
                To encourage meaningful learning, individual growth,
                creativity and strong values in every student.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="about-values-heading">
          <span className="about-eyebrow">THE VALUES WE BELIEVE IN</span>
          <h2>
            Growing With
            <span> Purpose.</span>
          </h2>
          <p>
            The principles that shape our learning culture
            and guide every step of a student's journey.
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((value, index) => (
            <article className="about-value-card" key={value.title}>
              <span className="about-value-number">
                0{index + 1}
              </span>
              <span className="about-value-icon">{value.icon}</span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-closing">
        <span className="about-eyebrow">THE AUVEXA PROMISE</span>
        <h2>
          Every child deserves
          <br />
          <span>the chance to shine.</span>
        </h2>
        <Link to="/admissions" className="about-closing-link">
          Begin Your Journey <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
