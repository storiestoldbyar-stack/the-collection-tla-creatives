"use client";

import { useState } from "react";
import Link from "next/link";
import ContactFields, { CONTACT_FIELDS_INITIAL_STATE } from "../../../components/ContactFields";
import { INTEREST_AREAS } from "../../../lib/constants";

const initialState = {
  ...CONTACT_FIELDS_INITIAL_STATE,
  emailOptIn: false,
  interestArea: "",
};

export default function NextForm() {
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
      const res = await fetch("/api/missed-founding", {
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

  if (status === "success" || status === "duplicate") {
    return (
      <div>
        <div className="form-success">
          <h2>You&apos;re on the list.</h2>
        </div>

        <ul className="benefits" style={{ marginTop: "2.5rem" }}>
          <li className="benefit">
            <h3>Apply for regular membership</h3>
            <p>Regular membership is $600 a year. Join the waitlist and we&apos;ll reach out when you can apply.</p>
            <p>
              <Link href="/the-collection/waitlist">Join the waitlist →</Link>
            </p>
          </li>
          <li className="benefit">
            <h3>Compete in Bright Winter</h3>
            <p>
              A one-night team competition on Feb 19, 2027. Every named team member gets a
              complimentary 1-month Collection trial.
            </p>
            <p>
              <Link href="/bright-winter">Learn more →</Link>
            </p>
          </li>
          <li className="benefit">
            <h3>Follow along</h3>
            <p>Stay close to everything we're building.</p>
            <p>
              <a href="https://www.instagram.com/tla.creatives/" target="_blank" rel="noreferrer">
                @tla.creatives on Instagram →
              </a>
            </p>
          </li>
        </ul>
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

      <div className="field field--optional">
        <label htmlFor="interestArea">What are you most interested in?</label>
        <select
          id="interestArea"
          value={fields.interestArea}
          onChange={(e) => update("interestArea", e.target.value)}
        >
          <option value="">Select one</option>
          {INTEREST_AREAS.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
        <p className="field__hint">Optional</p>
      </div>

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
        {submitting ? "Joining…" : "Join the List"}
      </button>
    </form>
  );
}
