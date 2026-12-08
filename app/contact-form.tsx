"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="form-field name-field">
        Your name
        <input autoComplete="name" name="name" placeholder="Enter your name" required />
      </label>
      <label className="form-field email-field">
        Email id
        <input
          autoComplete="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          required
        />
      </label>
      <label className="form-field message-field">
        Message
        <textarea name="message" placeholder="Enter your message" required />
      </label>
      <button className="button" type="submit">
        Submit <span aria-hidden="true">→</span>
      </button>
      {submitted && (
        <p className="form-message" role="status">
          This demo form isn’t connected yet, so your message hasn’t been sent.
        </p>
      )}
    </form>
  );
}
