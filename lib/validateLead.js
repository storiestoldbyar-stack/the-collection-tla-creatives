import { DISCIPLINES, HEARD_FROM, isValidEmail } from "./constants";

/**
 * Validates the fields shared by every lead form (waitlist, founding,
 * missed-founding). Returns { error } or { fields }.
 */
export function parseContactFields(body) {
  const firstName = (body.firstName || "").trim();
  const lastName = (body.lastName || "").trim();
  const email = (body.email || "").trim();
  const phone = (body.phone || "").trim();
  const cityState = (body.cityState || "").trim();
  const discipline = (body.discipline || "").trim();
  const disciplineOther = (body.disciplineOther || "").trim();
  const portfolioLink = (body.portfolioLink || "").trim();
  const referralCode = (body.referralCode || "").trim();
  const howHeard = (body.howHeard || "").trim();
  const emailOptIn = body.emailOptIn === true;

  if (!firstName || !lastName || !email || !cityState || !discipline) {
    return { error: "Please fill in all required fields." };
  }
  if (!isValidEmail(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (!DISCIPLINES.includes(discipline)) {
    return { error: "Please choose a valid discipline." };
  }
  if (discipline === "Other" && !disciplineOther) {
    return { error: "Please tell us your discipline." };
  }
  if (howHeard && !HEARD_FROM.includes(howHeard)) {
    return { error: "Please choose a valid option." };
  }
  if (!emailOptIn) {
    return { error: "Please confirm you'd like to be emailed about The Collection." };
  }

  return {
    fields: {
      firstName,
      lastName,
      email,
      phone,
      cityState,
      discipline,
      disciplineOther: discipline === "Other" ? disciplineOther : "",
      portfolioLink,
      referralCode,
      howHeard,
      emailOptIn,
    },
  };
}
