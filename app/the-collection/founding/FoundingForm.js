"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ContactFields, { CONTACT_FIELDS_INITIAL_STATE } from "../../../components/ContactFields";

const initialState = {
  ...CONTACT_FIELDS_INITIAL_STATE,
  emailOptIn: false,
  workStatement: "",
  agreedToTerms: false,
};

export default function FoundingForm() {
  const router = useRouter();
  const [fields, setFields] = useState(initialState);
  const [status, setStatus] = useState("idle"); // idle | submitting | duplicate | error
  const [errorMessage, setErrorMessage] = useState("");

  function update(key, value) {
    setFields((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/founding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = await res.json();

      if (data.full) {
        router.push("/the-collection/next");
        return;
      }

      if (res.status === 409 || data.duplicate) {
        setStatus("duplicate");
        return;
      }

      if (!res.ok || !data.url) {
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      window.location.href = data.url;
    } catch (err) {
      setErrorMessage("We couldn't reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "duplicate") {
    return (
      <div className="form-success">
        <h2>You&apos;ve already applied.</h2>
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

      <div className="field">
        <label htmlFor="workStatement">Tell us about your work and why you want to join</label>
        <textarea
          id="workStatement"
          required
          value={fields.workStatement}
          onChange={(e) => update("workStatement", e.target.value)}
        />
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

      <div className="checkbox-field">
        <input
          id="agreedToTerms"
          type="checkbox"
          required
          checked={fields.agreedToTerms}
          onChange={(e) => update("agreedToTerms", e.target.checked)}
        />
        <label htmlFor="agreedToTerms">
          I understand my $50 holds a seat, the $450 balance is due January 1 (or on a monthly
          payment plan we&apos;ll set up with you), and my $50 is refunded in full if my
          application isn&apos;t approved.
        </label>
      </div>

      <button type="submit" className="btn btn--gold" disabled={submitting} style={{ width: "100%" }}>
        {submitting ? "Taking you to payment…" : "Claim a Founding Seat"}
      </button>
    </form>
  );
}
