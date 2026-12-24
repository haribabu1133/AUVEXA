
import {
  ArrowRight,
  BookOpen,
  Brain,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  Palette,
  School,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Academics.css";

const stages = [
  {
    number: "01",
    title: "Kindergarten",
    subtitle: "The Joy of First Discoveries",
    description:
      "A welcoming beginning where children explore, play, communicate and develop early learning skills.",
    icon: <Palette size={25} />,
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=900&q=85",
  },
  {
    number: "02",
    title: "Primary School",
    subtitle: "Building Strong Foundations",
    description:
      "Developing essential skills in language, mathematics, science and creative expression.",
    icon: <BookOpen size={25} />,
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&q=85",
  },
  {
    number: "03",
    title: "Middle School",
    subtitle: "Exploring New Possibilities",
    description:
      "Encouraging independent thinking, collaboration and deeper understanding across subjects.",
    icon: <Brain size={25} />,
    image:
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=900&q=85",
  },
  {
    number: "04",
    title: "Secondary School",
    subtitle: "Preparing for Tomorrow",
    description:
      "Strengthening subject knowledge, critical thinking and readiness for future opportunities.",
    icon: <GraduationCap size={25} />,
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900&q=85",
  },
];

const approaches = [
  {
    icon: <Brain size={25} />,
    title: "Critical Thinking",
    description:
      "Helping students ask questions, analyse ideas and develop independent thinking.",
  },
  {
    icon: <Lightbulb size={25} />,
    title: "Creative Learning",
    description:
      "Making room for imagination, expression and innovative ideas.",
  },
  {
    icon: <FlaskConical size={25} />,
    title: "Practical Exploration",
    description:
      "Connecting classroom concepts with experiments and real-world discovery.",
  },
  {
    icon: <School size={25} />,
    title: "Personal Growth",
    description:
      "Encouraging confidence, collaboration and a sense of responsibility.",
  },
];

export default function Academics() {
  return (
    <main className="academics-page">
      <section className="academics-hero">
        <div className="academics-hero-content">
          <span className="academics-eyebrow">LEARNING AT AUVEXA</span>
          <h1>
            Discover.
            <br />
            Understand.
            <br />
            <span>Become.</span>
          </h1>
          <p>
            Every stage of learning opens a new door.
            We encourage students to explore their interests,
            strengthen their knowledge and grow with confidence.
          </p>
          <Link to="/admissions" className="academics-hero-button">
            Explore Admissions <ArrowRight size={18} />
          </Link>
        </div>

        <div className="academics-hero-visual">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=85"
            alt="Students learning in a classroom"
          />
          <div className="academics-hero-note">
            <GraduationCap size={23} />
            <span>Learning for a lifetime</span>
          </div>
        </div>
      </section>

      <section className="academics-stages">
        <div className="academics-section-heading">
          <span className="academics-eyebrow">THE LEARNING JOURNEY</span>
          <h2>
            Every Age. Every Stage.
            <br />
            <span>Every Opportunity.</span>
          </h2>
          <p>
            A learning journey designed to support students as
            their knowledge, confidence and interests develop.
          </p>
        </div>

        <div className="academics-stage-list">
          {stages.map((stage) => (
            <article className="academics-stage-card" key={stage.number}>
              <div className="academics-stage-image">
                <img src={stage.image} alt={stage.title} />
                <span>{stage.number}</span>
              </div>

              <div className="academics-stage-content">
                <span className="academics-stage-icon">{stage.icon}</span>
                <span className="academics-stage-subtitle">
                  {stage.subtitle}
                </span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
                <Link to="/contact">
                  Enquire About Learning <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="academics-approach">
        <div className="academics-approach-heading">
          <span className="academics-eyebrow">BEYOND THE TEXTBOOK</span>
          <h2>
            Learning That
            <br />
            <span>Comes to Life.</span>
          </h2>
          <p>
            Meaningful education connects knowledge with curiosity,
            creativity and experiences that help students understand
            the world around them.
          </p>
        </div>

        <div className="academics-approach-grid">
          {approaches.map((item, index) => (
            <article className="academics-approach-card" key={item.title}>
              <span className="academics-approach-number">
                0{index + 1}
              </span>
              <span className="academics-approach-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="academics-cta">
        <div>
          <span className="academics-eyebrow">YOUR CHILD'S JOURNEY STARTS HERE</span>
          <h2>Let's Make Learning Meaningful.</h2>
          <p>Discover the opportunities that await at Auvexa.</p>
        </div>

        <Link to="/admissions">
          Discover Admissions <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
