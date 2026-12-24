
import { useState } from "react";
import {
  Bell,
  CalendarDays,
  FileText,
  ShieldCheck,
  HeartHandshake,
  MessageCircle,
  ChevronDown,
  ArrowRight,
  Download,
  GraduationCap,
  BookOpen,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./ParentsCorner.css";

const resources = [
  {
    icon: Bell,
    number: "01",
    title: "Notice Board",
    description:
      "Stay informed about school announcements, important updates and upcoming activities.",
    detail:
      "Official school notices and announcements can be published here once they are provided by the school.",
  },
  {
    icon: CalendarDays,
    number: "02",
    title: "Academic Calendar",
    description:
      "Keep track of academic activities, examination schedules and important school dates.",
    detail:
      "The verified academic calendar can be shared here for parents to view and download.",
  },
  {
    icon: FileText,
    number: "03",
    title: "Forms & Documents",
    description:
      "Find useful school forms, application documents and parent information resources.",
    detail:
      "Official forms and downloadable documents will be added when they are available.",
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "Student Safety",
    description:
      "Learn about the importance of a safe, caring and supportive school environment.",
    detail:
      "Parents can contact the school to learn about its verified student safety procedures.",
  },
  {
    icon: BookOpen,
    number: "05",
    title: "Learning Support",
    description:
      "Encourage positive learning habits and support your child's educational journey.",
    detail:
      "Connect with the school to discuss learning progress and available academic support.",
  },
  {
    icon: HeartHandshake,
    number: "06",
    title: "Parent Partnership",
    description:
      "Build a strong connection between families and the school community.",
    detail:
      "Contact the school to discuss parent meetings, communication and participation opportunities.",
  },
];

const faqs = [
  {
    question: "How can I enquire about school admissions?",
    answer:
      "Visit the Admissions page and complete the enquiry form. Your details will open in WhatsApp so you can send your enquiry to the school.",
  },
  {
    question: "How can I contact the school?",
    answer:
      "Visit the Contact page to find the enquiry form and available contact information.",
  },
  {
    question: "Where can I find school announcements?",
    answer:
      "The Parents Corner is designed to share official notices and updates. School announcements can be added once the school provides them.",
  },
  {
    question: "How can I ask about my child's learning progress?",
    answer:
      "Please contact the school directly to discuss your child's academic progress and available parent communication arrangements.",
  },
  {
    question: "Where can I find the academic calendar?",
    answer:
      "The academic calendar section is prepared for sharing verified school dates and schedules once they are provided.",
  },
];

export default function ParentsCorner() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeResource, setActiveResource] = useState(null);

  return (
    <main className="parents-page">

      {/* HERO */}

      <section className="parents-hero">
        <div className="parents-hero-content">
          <span className="parents-eyebrow">
            THE FAMILY CONNECTION
          </span>

          <h1>
            Together We Help
            <br />
            <span>Every Child Shine.</span>
          </h1>

          <p>
            A strong partnership between parents and educators
            creates a brighter learning journey. Welcome to
            your Auvexa parent community.
          </p>

          <a href="#parent-resources" className="parents-hero-btn">
            Explore Parent Resources <ArrowRight size={18} />
          </a>
        </div>

        <div className="parents-hero-image">
          <img
            src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200&q=85"
            alt="Child enjoying a learning activity"
          />

          <div className="parents-image-note">
            <HeartHandshake size={22} />
            <span>GROWING TOGETHER, EVERY DAY</span>
          </div>
        </div>
      </section>

      {/* INTRO */}

      <section className="parents-intro">
        <span className="parents-eyebrow">
          A PARTNERSHIP THAT MATTERS
        </span>

        <h2>
          Your Child's Journey.
          <br />
          Our Shared Responsibility.
        </h2>

        <p>
          We believe that children flourish when parents
          and educators work together with encouragement,
          understanding and a shared purpose.
        </p>
      </section>

      {/* RESOURCES */}

      <section className="parents-resources" id="parent-resources">
        <div className="parents-section-heading">
          <span className="parents-eyebrow">YOUR INFORMATION HUB</span>
          <h2>Everything Parents Need to Know.</h2>
          <p>
            Explore helpful resources designed to keep
            families connected with school life.
          </p>
        </div>

        <div className="parents-resource-grid">
          {resources.map((resource) => {
            const Icon = resource.icon;
            const isActive = activeResource === resource.number;

            return (
              <article
                className={
                  isActive
                    ? "parents-resource-card active"
                    : "parents-resource-card"
                }
                key={resource.number}
              >
                <div className="parents-resource-top">
                  <span className="parents-resource-icon">
                    <Icon size={25} />
                  </span>
                  <span className="parents-resource-number">
                    {resource.number}
                  </span>
                </div>

                <h3>{resource.title}</h3>

                <p>{resource.description}</p>

                {isActive && (
                  <div className="parents-resource-detail">
                    {resource.detail}
                  </div>
                )}

                <button
                  type="button"
                  className="parents-resource-link"
                  onClick={() =>
                    setActiveResource(isActive ? null : resource.number)
                  }
                  aria-expanded={isActive}
                >
                  {isActive ? "Show Less" : "Learn More"}
                  <ArrowRight size={16} />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* PARENT PARTNERSHIP */}

      <section className="parents-partnership">
        <div className="parents-partnership-image">
          <img
            src="https://images.unsplash.com/photo-1472162314594-eca3c3d90f7c?w=1100&q=85"
            alt="Parent spending quality time with a child"
          />
        </div>

        <div className="parents-partnership-content">
          <span className="parents-eyebrow">
            STRONGER TOGETHER
          </span>

          <h2>
            Little Steps Today.
            <br />
            Brighter Futures Tomorrow.
          </h2>

          <p>
            Every word of encouragement, every shared achievement
            and every moment of support helps children build
            confidence and discover their potential.
          </p>

          <div className="parents-partnership-point">
            <HeartHandshake size={21} />
            <span>Stay connected with your child's school journey.</span>
          </div>

          <div className="parents-partnership-point">
            <GraduationCap size={21} />
            <span>Celebrate learning, curiosity and achievement.</span>
          </div>

          <div className="parents-partnership-point">
            <MessageCircle size={21} />
            <span>Maintain open communication with educators.</span>
          </div>

          <Link to="/contact" className="parents-contact-btn">
            Connect With Our School <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* FAQ */}

      <section className="parents-faq">
        <div className="parents-faq-heading">
          <span className="parents-eyebrow">NEED SOME HELP?</span>
          <h2>Frequently Asked Questions.</h2>
          <p>
            Find answers to some common questions from parents.
          </p>
        </div>

        <div className="parents-faq-list">
          {faqs.map((faq, index) => (
            <article
              className={
                openFaq === index
                  ? "parents-faq-item open"
                  : "parents-faq-item"
              }
              key={faq.question}
            >
              <button
                type="button"
                className="parents-faq-question"
                onClick={() =>
                  setOpenFaq(openFaq === index ? null : index)
                }
                aria-expanded={openFaq === index}
              >
                <span>{faq.question}</span>
                <ChevronDown size={20} />
              </button>

              {openFaq === index && (
                <div className="parents-faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* CLOSING */}

      <section className="parents-closing">
        <span className="parents-eyebrow">WE ARE HERE FOR YOUR FAMILY</span>

        <h2>
          Let's Make Every
          <br />
          Learning Moment Count.
        </h2>

        <p>
          Your involvement makes a difference.
          Let's create brighter possibilities together.
        </p>

        <div className="parents-closing-actions">
          <Link to="/contact">
            Contact the School <ArrowRight size={17} />
          </Link>

          <Link to="/admissions">
            Explore Admissions <GraduationCap size={18} />
          </Link>
        </div>
      </section>

    </main>
  );
}
