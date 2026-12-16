import { useState } from "react";
import { submitRsvp } from "../lib/api.js";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  guests: "2",
  message: "",
  consent: false,
  company: ""
};

export default function RsvpForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  function updateField(event) {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value
    }));

    setErrors((current) => {
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setStatus("loading");
    setErrors({});
    setResult(null);

    try {
      const data = await submitRsvp({
        ...form,
        guests: Number(form.guests)
      });

      setResult(data);
      setStatus("success");
      setForm(initialForm);
    } catch (error) {
      setErrors(error.errors || {});
      setResult({
        ok: false,
        message: error.message || "Unable to submit RSVP."
      });
      setStatus("error");
    }
  }

  const isLoading = status === "loading";

  return (
    <form className="rsvp-form" onSubmit={handleSubmit} noValidate>
      <div className="honeypot" aria-hidden="true">
        <label>
          Company
          <input
            tabIndex="-1"
            autoComplete="off"
            name="company"
            value={form.company}
            onChange={updateField}
          />
        </label>
      </div>

      <div className="form-grid">
        <label className="field">
          <span>Full name *</span>
          <input
            name="name"
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={updateField}
            autoComplete="name"
            required
          />
          {errors.name && <small className="field-error">{errors.name}</small>}
        </label>

        <label className="field">
          <span>Email *</span>
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={updateField}
            autoComplete="email"
            required
          />
          {errors.email && <small className="field-error">{errors.email}</small>}
        </label>

        <label className="field">
          <span>Phone</span>
          <input
            name="phone"
            type="tel"
            placeholder="+91 98765 43210"
            value={form.phone}
            onChange={updateField}
            autoComplete="tel"
          />
          {errors.phone && <small className="field-error">{errors.phone}</small>}
        </label>

        <label className="field">
          <span>Guests *</span>
          <select
            name="guests"
            value={form.guests}
            onChange={updateField}
            required
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
              <option key={number} value={number}>
                {number} {number === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
          {errors.guests && (
            <small className="field-error">{errors.guests}</small>
          )}
        </label>
      </div>

      <label className="field">
        <span>Message</span>
        <textarea
          name="message"
          rows="4"
          placeholder="Any dietary preference or note?"
          value={form.message}
          onChange={updateField}
        />
        {errors.message && (
          <small className="field-error">{errors.message}</small>
        )}
      </label>

      <label className="checkbox-field">
        <input
          name="consent"
          type="checkbox"
          checked={form.consent}
          onChange={updateField}
        />
        <span>I agree to receive opening event updates by email.</span>
      </label>

      {errors.consent && (
        <small className="field-error">{errors.consent}</small>
      )}

      <button className="button button-primary full-width" disabled={isLoading}>
        {isLoading ? "Reserving..." : "Reserve My Spot"}
      </button>

      {result && (
        <div
          className={`form-message ${
            result.ok ? "form-message-success" : "form-message-error"
          }`}
          role="status"
        >
          <strong>{result.ok ? "Reserved!" : "Could not reserve"}</strong>
          <p>{result.message}</p>
          {result.id && <small>Reference ID: {result.id}</small>}
        </div>
      )}
    </form>
  );
}
