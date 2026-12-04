import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  }

  return (
    <section className="card">
      <h1>Contact Us</h1>
      <p style={{ marginTop: "0.5rem", marginBottom: "1.5rem", color: "var(--text-secondary)" }}>
        Have feedback on the weather telemetry or feature suggestions? Send us a message below.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="contact-name">Full Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Jane Doe"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact-email">Email Address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="jane@example.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows="4"
            required
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn-primary">
          Send Message
        </button>
      </form>

      {submitted && (
        <div className="status-msg" role="status">
          Thank you! Your message has been recorded successfully.
        </div>
      )}
    </section>
  );
}