
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  GraduationCap,
  MessageCircle,
  School,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Admissions.css";

const admissionSteps = [
  {
    number: "01",
    title: "Submit an Enquiry",
    description: "Share your details and tell us about your child's learning needs.",
  },
  {
    number: "02",
    title: "Connect With Us",
    description: "Our admissions team can guide you through the next steps.",
  },
  {
    number: "03",
    title: "Complete Application",
    description: "Submit the application and the required supporting documents.",
  },
  {
    number: "04",
    title: "Admission Confirmation",
    description: "Receive further guidance after the school reviews your application.",
  },
];

const documents = [
  "Birth certificate",
  "Previous school records, if applicable",
  "Recent passport-size photographs",
  "Parent or guardian identification",
  "Transfer certificate, if applicable",
];

export default function Admissions() {
  const [formData, setFormData] = useState({
    parentName: "",
    studentName: "",
    phone: "",
    email: "",
    grade: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(formData.phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    const whatsappMessage = `
Hello AUVEXA International School!

Admission Enquiry

Parent Name: ${formData.parentName}
Student Name: ${formData.studentName}
Phone: ${formData.phone}
Email: ${formData.email}
Grade Interested In: ${formData.grade}
Message: ${formData.message}
    `;

    const whatsappURL = `https://wa.me/918838481133?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setSubmitted(true);
  };

  return (
    <main className="admissions-page">
      <section className="admissions-hero">
        <div className="admissions-hero-content">
          <span className="admissions-eyebrow">
            YOUR JOURNEY STARTS HERE
          </span>

          <h1>
            A Bright Future
            <br />
            <span>Starts Here.</span>
          </h1>

          <p>
            Every great journey begins with a first step.
            Discover an educational environment where children
            are encouraged to learn, explore and grow.
          </p>

          <a href="#admission-enquiry" className="admissions-primary-btn">
            Enquire About Admissions <ArrowRight size={18} />
          </a>
        </div>

        <div className="admissions-hero-image">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=85"
            alt="Children learning in a classroom"
          />

          <div className="admissions-image-label">
            <GraduationCap size={23} />
            <span>THE FIRST STEP TO A BRIGHTER TOMORROW</span>
          </div>
        </div>
      </section>

      <section className="admissions-intro">
        <span className="admissions-eyebrow">JOIN THE AUVEXA COMMUNITY</span>

        <h2>
          A Place to Learn.
          <br />
          A Place to Belong.
        </h2>

        <p>
          We welcome families who believe in meaningful learning,
          personal growth and helping every child discover their potential.
        </p>
      </section>

      <section className="admissions-process" id="admission-process">
        <div className="admissions-section-heading">
          <span className="admissions-eyebrow">HOW TO GET STARTED</span>
          <h2>Your Admission Journey.</h2>
        </div>

        <div className="admissions-steps">
          {admissionSteps.map((step) => (
            <article className="admissions-step" key={step.number}>
              <span className="admissions-step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="admissions-information">
        <div className="admissions-information-image">
          <img
            src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1000&q=85"
            alt="Students studying together"
          />
        </div>

        <div className="admissions-information-content">
          <span className="admissions-eyebrow">PLAN YOUR NEXT STEP</span>

          <h2>Everything Begins With a Conversation.</h2>

          <p>
            Speak with our team to understand the application process,
            grade availability and opportunities to visit the school.
          </p>

          <div className="admissions-info-item">
            <School size={21} />
            <span>Ask about available grade levels.</span>
          </div>

          <div className="admissions-info-item">
            <MessageCircle size={21} />
            <span>Discuss your child's learning journey.</span>
          </div>

          <div className="admissions-info-item">
            <FileText size={21} />
            <span>Understand the application requirements.</span>
          </div>

          <Link to="/contact" className="admissions-secondary-btn">
            Contact the School <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="admissions-documents">
        <div>
          <span className="admissions-eyebrow">BE PREPARED</span>
          <h2>Documents to Keep Ready.</h2>
          <p>
            The following is a general checklist. Please confirm the
            official requirements with the school.
          </p>
        </div>

        <div className="admissions-document-list">
          {documents.map((document) => (
            <div className="admissions-document-item" key={document}>
              <CheckCircle2 size={20} />
              <span>{document}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="admissions-enquiry" id="admission-enquiry">
        <div className="admissions-enquiry-content">
          <span className="admissions-eyebrow">WE WOULD LOVE TO HEAR FROM YOU</span>

          <h2>Start Your Child's Journey.</h2>

          <p>
            Complete the enquiry form. Your details will be prepared
            as a WhatsApp message to the school.
          </p>

          <div className="admissions-enquiry-note">
            <MessageCircle size={20} />
            <span>Enquiries open directly in WhatsApp for you to send.</span>
          </div>
        </div>

        <form className="admissions-form" onSubmit={handleSubmit}>
          {submitted && (
            <div className="admissions-success">
              Your WhatsApp enquiry window has been opened.
              Please send the message to complete your enquiry.
            </div>
          )}

          <div className="admissions-form-heading">
            <h3>Admission Enquiry</h3>
            <span>All fields marked * are required.</span>
          </div>

          <div className="admissions-form-grid">
            <label>
              Parent / Guardian Name *
              <input
                type="text"
                name="parentName"
                placeholder="Enter your name"
                value={formData.parentName}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Student Name *
              <input
                type="text"
                name="studentName"
                placeholder="Enter student's name"
                value={formData.studentName}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Mobile Number *
              <input
                type="tel"
                name="phone"
                placeholder="10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                maxLength={10}
                required
              />
            </label>

            <label>
              Email Address *
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>

            <label className="admissions-full-width">
              Grade Interested In *
              <select
                name="grade"
                value={formData.grade}
                onChange={handleChange}
                required
              >
                <option value="">Select a grade</option>
                <option value="Kindergarten">Kindergarten</option>
                <option value="Primary School">Primary School</option>
                <option value="Middle School">Middle School</option>
                <option value="Secondary School">Secondary School</option>
              </select>
            </label>

            <label className="admissions-full-width">
              Message
              <textarea
                name="message"
                rows="4"
                placeholder="Tell us how we can help..."
                value={formData.message}
                onChange={handleChange}
              />
            </label>
          </div>

          <button type="submit" className="admissions-submit-btn">
            Send Enquiry on WhatsApp <ArrowRight size={18} />
          </button>

          <p className="admissions-form-disclaimer">
            This form opens WhatsApp with your enquiry details.
            It does not store or submit information to a school database.
          </p>
        </form>
      </section>

      <section className="admissions-closing">
        <h2>Let's Build a Brighter Tomorrow Together.</h2>
        <Link to="/contact">
          Connect With Our School <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
