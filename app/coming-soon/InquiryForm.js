"use client";

import { useState } from "react";
import { INQUIRY_SERVICES, INQUIRY_TIMELINES } from "../../lib/inquiry";

const initialState = {
  name: "",
  email: "",
  phone: "",
  services: [],
  timeline: "",
  message: "",
  website: "",
};

export default function InquiryForm() {
  const [fields, setFields] = useState(initialState);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");

  function update(key, value) {
    setFields((prev) => ({ ...prev, [key]: value }));
  }

  function toggleService(service) {
    setFields((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setErrorMessage(
        "We couldn't reach the server. Please check your connection, or email hello@tlacreatives.com."
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    const firstName = fields.name.trim().split(/\s+/)[0];
    return (
      <div className="form-success" role="status">
        <h2>Got it{firstName ? `, ${firstName}` : ""}.</h2>
        <p>
          Your note is with our team now, not a bot. Expect a personal reply
          from hello@tlacreatives.com within 2 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate={false}>
      <h2 className="tla-splash__form-title">Tell us what you need</h2>

      {status === "error" && (
        <div className="form-error" role="alert">
          {errorMessage}
        </div>
      )}

      <div className="field">
        <label htmlFor="inq-name">Name</label>
        <input
          id="inq-name"
          type="text"
          required
          autoComplete="name"
          value={fields.name}
          onChange={(e) => update("name", e.target.value)}
        />
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="inq-email">Email</label>
          <input
            id="inq-email"
            type="email"
            required
            autoComplete="email"
            value={fields.email}
            onChange={(e) => update("email", e.target.value)}
          />
        </div>
        <div className="field field--optional">
          <label htmlFor="inq-phone">Phone</label>
          <input
            id="inq-phone"
            type="tel"
            autoComplete="tel"
            value={fields.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
          <p className="field__hint">Optional</p>
        </div>
      </div>

      <fieldset className="field tla-splash__services">
        <legend>What can we help with?</legend>
        {INQUIRY_SERVICES.map((service) => (
          <label key={service} className="tla-splash__chip">
            <input
              type="checkbox"
              checked={fields.services.includes(service)}
              onChange={() => toggleService(service)}
            />
            <span>{service}</span>
          </label>
        ))}
      </fieldset>

      <div className="field">
        <label htmlFor="inq-message">Tell us about it</label>
        <textarea
          id="inq-message"
          required
          maxLength={4000}
          value={fields.message}
          onChange={(e) => update("message", e.target.value)}
        />
      </div>

      <div className="field field--optional">
        <label htmlFor="inq-timeline">Timeline</label>
        <select
          id="inq-timeline"
          value={fields.timeline}
          onChange={(e) => update("timeline", e.target.value)}
        >
          <option value="">Choose one</option>
          {INQUIRY_TIMELINES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <p className="field__hint">Optional</p>
      </div>

      <div className="tla-splash__hp" aria-hidden="true">
        <label htmlFor="inq-website">Website</label>
        <input
          id="inq-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={fields.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn--gold" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Send it to a real person"}
      </button>
    </form>
  );
}
