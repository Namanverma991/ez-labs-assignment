import React, { useState } from "react";
import axios from "axios";
import "../App.css";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, phone, message } = formData;
    if (!name || !email || !phone || !message) {
      setStatus("Please fill all fields");
      return;
    }

    try {
      await axios.post(
        "https://vernanbackend.ezlab.in/api/contact-us/",
        formData
      );
      setStatus("Form Submitted!");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("Submission failed!");
    }

    setTimeout(() => setStatus(""), 3000);
  };

  return (
    <section className="contact-section">
      <h2>Contact Us</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-inner">
          {["name", "email", "phone", "message"].map((field) => (
            <div
              key={field}
              className={`input-wrapper ${formData[field] ? "filled" : ""}`}
            >
              {field !== "message" ? (
                <input
                  type={field === "email" ? "email" : "text"}
                  name={field}
                  placeholder=" "
                  value={formData[field]}
                  onChange={handleChange}
                  required
                />
              ) : (
                <textarea
                  name="message"
                  placeholder=" "
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                />
              )}
              <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
            </div>
          ))}
          <button type="submit" className="ripple-btn">
            Submit
          </button>
        </div>
      </form>
      {status && <div className="form-status">{status}</div>}
    </section>
  );
};

export default ContactForm;
