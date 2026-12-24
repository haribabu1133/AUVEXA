
import { useState } from "react";
import {
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
} from "lucide-react";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    const whatsappMessage = `
Hello AUVEXA International School!

New Contact Enquiry

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}
    `;

    const whatsappURL = `https://wa.me/918838481133?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="contact-page">

      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-eyebrow">
            WE ARE HERE TO HELP
          </span>

          <h1>
            Let's Start a
            <br />
            <span>Conversation.</span>
          </h1>

          <p>
            Have a question about admissions, academics or
            school life? We would love to hear from you.
            Reach out to our team.
          </p>

          <a href="#contact-details" className="contact-hero-btn">
            Get in Touch <ArrowRight size={18} />
          </a>
        </div>

        <div className="contact-hero-image">
          <img
            src="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=1200&q=85"
            alt="Students learning together"
          />

          <div className="contact-image-caption">
            A COMMUNITY THAT CARES
          </div>
        </div>
      </section>

      <section className="contact-intro">
        <span className="contact-eyebrow">CONNECT WITH AUVEXA</span>

        <h2>
          Every Great Journey
          <br />
          Begins With a Hello.
        </h2>

        <p>
          Whether you are exploring our school or looking
          for more information, our team is ready to guide you.
        </p>
      </section>

      <section className="contact-details" id="contact-details">
        <div className="contact-detail-card">
          <span className="contact-detail-icon">
            <MapPin size={25} />
          </span>
          <h3>Visit Our School</h3>
          <p>[Add the official school address]</p>
        </div>

        <div className="contact-detail-card">
          <span className="contact-detail-icon">
            <Phone size={25} />
          </span>
          <h3>Call Our Team</h3>
          <p>[Add the official school phone number]</p>
        </div>

        <div className="contact-detail-card">
          <span className="contact-detail-icon">
            <Mail size={25} />
          </span>
          <h3>Email Us</h3>
          <p>[Add the official school email]</p>
        </div>

        <div className="contact-detail-card">
          <span className="contact-detail-icon">
            <Clock size={25} />
          </span>
          <h3>Office Hours</h3>
          <p>[Add the official school office hours]</p>
        </div>
      </section>

      <section className="contact-message-section">
        <div className="contact-message-content">
          <span className="contact-eyebrow">SEND US A MESSAGE</span>

          <h2>
            How Can We
            <br />
            Help You Today?
          </h2>

          <p>
            Share your questions with us. Complete the form
            and continue your enquiry through WhatsApp.
          </p>

          <div className="contact-message-note">
            <MessageCircle size={23} />
            <span>
              Your enquiry will be prepared in WhatsApp.
              You can review it before sending.
            </span>
          </div>

          <div className="contact-message-decoration">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-heading">
            <h3>Send an Enquiry</h3>
            <p>We look forward to hearing from you.</p>
          </div>

          <div className="contact-form-grid">
            <label>
              Your Name *
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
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

            <label className="contact-full-width">
              Email Address *
              <input
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>

            <label className="contact-full-width">
              Subject *
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              >
                <option value="">Choose an enquiry topic</option>
                <option value="Admissions">Admissions</option>
                <option value="Academics">Academics</option>
                <option value="School Facilities">School Facilities</option>
                <option value="Student Activities">Student Activities</option>
                <option value="General Enquiry">General Enquiry</option>
              </select>
            </label>

            <label className="contact-full-width">
              Your Message *
              <textarea
                name="message"
                rows="5"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <button type="submit" className="contact-submit-btn">
            Continue to WhatsApp <Send size={17} />
          </button>

          <p className="contact-form-disclaimer">
            Your message opens in WhatsApp. Please press Send
            there to complete your enquiry.
          </p>
        </form>
      </section>

      <section className="contact-closing">
        <span className="contact-eyebrow">AUVEXA INTERNATIONAL SCHOOL</span>

        <h2>
          We Look Forward to
          <br />
          Connecting With You.
        </h2>

        <p>Inspiring Minds. Building Tomorrow.</p>
      </section>

    </main>
  );
}
