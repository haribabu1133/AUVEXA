
import {
  ArrowRight,
  Music2,
  Palette,
  Trophy,
  Users,
  PartyPopper,
  Star,
  Camera,
  BookOpen,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./StudentLife.css";

const activities = [
  {
    number: "01",
    icon: <Music2 />,
    title: "Music & Dance",
    category: "PERFORMING ARTS",
    description:
      "A space for students to discover rhythm, express themselves and develop confidence through music and dance.",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=900&q=85",
  },
  {
    number: "02",
    icon: <Palette />,
    title: "Arts & Creativity",
    category: "CREATIVE EXPRESSION",
    description:
      "Encouraging imagination through drawing, painting, crafts and hands-on creative activities.",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900&q=85",
  },
  {
    number: "03",
    icon: <Trophy />,
    title: "Sports & Competitions",
    category: "ACTIVE LEARNING",
    description:
      "Building teamwork, discipline and a positive sporting spirit through physical activities and competitions.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900&q=85",
  },
];

const experiences = [
  {
    icon: <Users />,
    title: "Morning Assembly",
    description:
      "Beginning each day with shared values, communication and a sense of community.",
  },
  {
    icon: <PartyPopper />,
    title: "Cultural Celebrations",
    description:
      "Celebrating traditions, creativity and the joy of coming together.",
  },
  {
    icon: <Star />,
    title: "Student Achievements",
    description:
      "Recognising effort, progress, participation and individual accomplishments.",
  },
  {
    icon: <Camera />,
    title: "Annual Day & Events",
    description:
      "Creating memorable opportunities for students to share their talents.",
  },
  {
    icon: <BookOpen />,
    title: "Student Clubs",
    description:
      "Exploring interests through collaborative activities and shared learning.",
  },
];

export default function StudentLife() {
  return (
    <main className="student-life-page">
      <section className="student-life-hero">
        <div className="student-life-hero-content">
          <span className="student-life-eyebrow">
            LIFE AT AUVEXA
          </span>

          <h1>
            Learn, Laugh,
            <br />
            <span>Live & Shine.</span>
          </h1>

          <p>
            School life is more than lessons and classrooms.
            It is about friendships, new experiences, discovering
            talents and creating memories that last a lifetime.
          </p>

          <Link to="/gallery" className="student-life-hero-button">
            Explore School Moments <ArrowRight size={18} />
          </Link>

          <div className="student-life-hero-note">
            <span></span>
            EVERY CHILD HAS A STORY TO TELL
          </div>
        </div>

        <div className="student-life-hero-image">
          <img
            src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200&q=85"
            alt="Children enjoying a school activity"
          />
          <div className="student-life-image-caption">
            <strong>Moments That Matter</strong>
            <span>Learning beyond the classroom</span>
          </div>
        </div>
      </section>

      <section className="student-life-intro">
        <span className="student-life-eyebrow">
          DISCOVER YOUR PASSION
        </span>

        <h2>
          A World of Experiences.
          <br />
          A Lifetime of Memories.
        </h2>

        <p>
          Every child deserves opportunities to explore interests,
          build friendships and grow into a confident individual.
        </p>
      </section>

      <section className="student-activities">
        <div className="student-section-heading">
          <div>
            <span className="student-life-eyebrow">
              EXPLORE YOUR INTERESTS
            </span>
            <h2>Find What Makes You Shine.</h2>
          </div>

          <span className="student-section-label">
            ACTIVITIES & TALENTS
          </span>
        </div>

        <div className="student-activity-grid">
          {activities.map((activity) => (
            <article className="student-activity-card" key={activity.number}>
              <div className="student-activity-image">
                <img src={activity.image} alt={activity.title} />
                <span className="student-activity-number">
                  {activity.number}
                </span>
              </div>

              <div className="student-activity-content">
                <div className="student-activity-icon">
                  {activity.icon}
                </div>

                <span className="student-activity-category">
                  {activity.category}
                </span>

                <h3>{activity.title}</h3>
                <p>{activity.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="student-experiences">
        <div className="student-experiences-heading">
          <span className="student-life-eyebrow">
            THE LITTLE THINGS THAT MATTER
          </span>

          <h2>
            Every Day Brings
            <br />
            Something New.
          </h2>

          <p>
            From shared celebrations to personal milestones,
            everyday experiences help shape a student's journey.
          </p>
        </div>

        <div className="student-experience-list">
          {experiences.map((experience, index) => (
            <article className="student-experience-item" key={experience.title}>
              <span className="student-experience-number">
                0{index + 1}
              </span>

              <div className="student-experience-icon">
                {experience.icon}
              </div>

              <div className="student-experience-text">
                <h3>{experience.title}</h3>
                <p>{experience.description}</p>
              </div>

              <ArrowRight className="student-experience-arrow" size={20} />
            </article>
          ))}
        </div>
      </section>

      <section className="student-life-quote">
        <span className="student-life-eyebrow">
          GROWING TOGETHER
        </span>

        <h2>
          "The best memories
          <br />
          begin with a little curiosity."
        </h2>

        <Link to="/admissions">
          Begin Your Auvexa Journey <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
