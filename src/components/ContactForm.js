import React, { useState } from "react";
import useScrollAnimation from "../useScrollAnimation";

function ContactForm({ content }) {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [ref, isVisible] = useScrollAnimation();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks ${formData.name}, we’ll contact you at ${formData.email}`);
    setFormData({ name: "", email: "" });
  };

  return (
    <section
      ref={ref}
      className={`contact fade-section ${isVisible ? "visible" : ""}`}
      id="contact"
    >
      <h2>{content.contactTitle}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <button type="submit">{content.submit}</button>
      </form>
    </section>
  );
}

export default ContactForm;
