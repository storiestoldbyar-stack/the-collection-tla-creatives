"use client";

import { useState } from "react";
import ContactFields, { CONTACT_FIELDS_INITIAL_STATE } from "../../components/ContactFields";

const initialState = {
  ...CONTACT_FIELDS_INITIAL_STATE,
  emailOptIn: false,
};

export default function WaitlistForm() {
  const [fields, setFields] = useState(initialState);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | duplicate | error
  const [errorMessage, setErrorMessage] = useState("");

  function update(key, value) {
    setFields((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = await res.json();

      if (res.status === 409 || data.duplicate) {
        setStatus("duplicate");
        return;
      }

      if (!res.ok) {
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch (err) {
      setErrorMessage("We couldn't reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="form-success">
        <h2>You&apos;re on the list.</h2>
        <p>
          Watch your inbox for the application link on November 27.
        </p>
        <p>
          <a href="https://www.instagram.com/tla.creatives/" target="_blank" rel="noreferrer">
            Follow @tla.creatives on Instagram
          </a>
        </p>
      </div>
    );
  }

  if (status === "duplicate") {
    return (
      <div className="form-success">
        <h2>You&apos;re already on the list.</h2>
        <p>We&apos;ll be in touch.</p>
        <p>
          <a href="https://www.instagram.com/tla.creatives/" target="_blank" rel="noreferrer">
            Follow @tla.creatives on Instagram
          </a>
        </p>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate>
      {status === "error" && (
        <p className="form-error" role="alert">
          {errorMessage}
        </p>
      )}

      <ContactFields fields={fields} update={update} />

      <div className="checkbox-field">
        <input
          id="emailOptIn"
          type="checkbox"
          required
          checked={fields.emailOptIn}
          onChange={(e) => update("emailOptIn", e.target.checked)}
        />
        <label htmlFor="emailOptIn">Yes, email me about The Collection.</label>
      </div>

      <button type="submit" className="btn btn--gold" disabled={submitting} style={{ width: "100%" }}>
        {submitting ? "Joining…" : "Join the Waitlist"}
      </button>
    </form>
  );
}
