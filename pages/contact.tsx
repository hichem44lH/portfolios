// pages/contact.tsx
// ---------------------------------------------------------------
// PURPOSE: Contact page — served at the "/contact" route.
// FORM:    Uses React controlled inputs (useState) to manage form
//          state. In production, wire the handleSubmit function
//          to an API route (pages/api/contact.ts) or a service
//          like Formspree / EmailJS.
// ---------------------------------------------------------------

import type { NextPage } from 'next';
import Head from 'next/head';
import { useState } from 'react'; // React hook for managing form state
import styles from '../styles/Contact.module.css';

// TypeScript interface for form field values
interface FormState {
  name: string;
  email: string;
  message: string;
}

const Contact: NextPage = () => {
  // `form` holds all input values; `setForm` updates them
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  });

  // Tracks whether the form was successfully submitted
  const [submitted, setSubmitted] = useState(false);

  // Generic change handler — works for all inputs and textarea
  // `e.target.name` must match the key in FormState
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Called when the user clicks "Send Message"
  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();

    // TODO: Replace this with a real API call, e.g.:
    // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) })
    console.log('Form submitted:', form);

    setSubmitted(true);
    setForm({ name: '', email: '', message: '' }); // Reset fields
  };

  return (
    <>
      <Head>
        <title>Contact — YourName</title>
      </Head>

      <div className={styles.page}>
        <h1 className={styles.pageTitle}>
          Get In <span>Touch</span>
        </h1>
        <div className={styles.divider} />

        <div className={styles.layout}>
          {/* LEFT: Contact information */}
          <div className={styles.info}>
            <p>
              Have a project in mind or want to chat? I&apos;m always open to
              new opportunities and interesting conversations.
            </p>

            <div className={styles.contactItem}>
              <span>Email</span>
              <a href="mailto:you@example.com">you@example.com</a>
            </div>

            <div className={styles.contactItem}>
              <span>GitHub</span>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                github.com/yourusername
              </a>
            </div>

            <div className={styles.contactItem}>
              <span>LinkedIn</span>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                linkedin.com/in/yourprofile
              </a>
            </div>

            <div className={styles.contactItem}>
              <span>Location</span>
              <span style={{ color: 'var(--text)' }}>Tunis, Tunisia 🇹🇳</span>
            </div>
          </div>

          {/* RIGHT: Contact form */}
          <div className={styles.form}>
            {/* Name field */}
            <div className={styles.field}>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"           /* Must match the FormState key */
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            {/* Email field */}
            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            {/* Message textarea */}
            <div className={styles.field}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={handleChange}
              />
            </div>

            {/* Submit button */}
            <button className={styles.submit} onClick={handleSubmit}>
              Send Message →
            </button>

            {/* Success message shown after submission */}
            {submitted && (
              <p className={styles.success}>
                ✓ Message sent! I&apos;ll get back to you soon.
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
