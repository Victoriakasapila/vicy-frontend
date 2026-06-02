import { useState } from "react";
import { submitContact } from "../api";

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      const result = await submitContact(form);
      setStatus({
        type: "success",
        text: result.message || "Message sent successfully!",
      });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      const msg =
        err?.response?.data?.error ||
        err?.message ||
        "Failed to send message. Please try again.";
      setStatus({ type: "error", text: msg });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <form className="contact-form card" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? "Sending…" : "Send Message"}
        </button>
      </form>
      {status.text && (
        <p
          className={`form-status form-status--${status.type}`}
          role="status"
        >
          {status.text}
        </p>
      )}
    </>
  );
}

export default ContactForm;
