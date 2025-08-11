import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Header />
      <div className="contact-container">
        <h1>Contact Me</h1>
        {submitted ? (
          <div className="contact-success">Thank you for reaching out! I'll get back to you soon.</div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name:
              <input type="text" name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label>
              Email:
              <input type="email" name="email" value={form.email} onChange={handleChange} required />
            </label>
            <label>
              Message:
              <textarea name="message" value={form.message} onChange={handleChange} required />
            </label>
            <button type="submit">Send</button>
          </form>
        )}
      </div>
      <div style={{flex: 1}}></div>
      <Footer />
    </>
  );
};

export default Contact;
