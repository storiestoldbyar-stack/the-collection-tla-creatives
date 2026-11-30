"use client";

import { DISCIPLINES, HEARD_FROM } from "../lib/constants";

export default function ContactFields({ fields, update }) {
  return (
    <>
      <div className="field-row">
        <div className="field">
          <label htmlFor="firstName">First name</label>
          <input
            id="firstName"
            type="text"
            required
            autoComplete="given-name"
            value={fields.firstName}
            onChange={(e) => update("firstName", e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="lastName">Last name</label>
          <input
            id="lastName"
            type="text"
            required
            autoComplete="family-name"
            value={fields.lastName}
            onChange={(e) => update("lastName", e.target.value)}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          required
          autoComplete="email"
          value={fields.email}
          onChange={(e) => update("email", e.target.value)}
        />
      </div>

      <div className="field field--optional">
        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          value={fields.phone}
          onChange={(e) => update("phone", e.target.value)}
        />
        <p className="field__hint">Optional</p>
      </div>

      <div className="field">
        <label htmlFor="cityState">City and state</label>
        <input
          id="cityState"
          type="text"
          required
          placeholder="Fort Wayne, IN"
          value={fields.cityState}
          onChange={(e) => update("cityState", e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="discipline">Primary discipline</label>
        <select
          id="discipline"
          required
          value={fields.discipline}
          onChange={(e) => update("discipline", e.target.value)}
        >
          <option value="" disabled>
            Select one
          </option>
          {DISCIPLINES.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {fields.discipline === "Other" && (
        <div className="field">
          <label htmlFor="disciplineOther">Tell us your discipline</label>
          <input
            id="disciplineOther"
            type="text"
            required
            value={fields.disciplineOther}
            onChange={(e) => update("disciplineOther", e.target.value)}
          />
        </div>
      )}

      <div className="field field--optional">
        <label htmlFor="portfolioLink">Portfolio or Instagram link</label>
        <input
          id="portfolioLink"
          type="text"
          placeholder="instagram.com/yourname"
          value={fields.portfolioLink}
          onChange={(e) => update("portfolioLink", e.target.value)}
        />
        <p className="field__hint">Optional</p>
      </div>

      <div className="field field--optional">
        <label htmlFor="referralCode">Referral code</label>
        <input
          id="referralCode"
          type="text"
          value={fields.referralCode}
          onChange={(e) => update("referralCode", e.target.value)}
        />
        <p className="field__hint">Optional</p>
      </div>

      <div className="field field--optional">
        <label htmlFor="howHeard">How did you hear about us?</label>
        <select
          id="howHeard"
          value={fields.howHeard}
          onChange={(e) => update("howHeard", e.target.value)}
        >
          <option value="">Select one</option>
          {HEARD_FROM.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>
        <p className="field__hint">Optional</p>
      </div>
    </>
  );
}

export const CONTACT_FIELDS_INITIAL_STATE = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  cityState: "",
  discipline: "",
  disciplineOther: "",
  portfolioLink: "",
  referralCode: "",
  howHeard: "",
};
