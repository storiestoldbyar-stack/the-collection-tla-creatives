import { isValidEmail } from "./constants";

export const INQUIRY_SERVICES = [
  "Brand and graphic design",
  "Website",
  "Photo or video",
  "Event or production",
  "Joining The Collection",
  "Something else",
];

export const INQUIRY_TIMELINES = [
  "As soon as possible",
  "In the next 1 to 3 months",
  "Just exploring",
];

const MAX_MESSAGE = 4000;

/** Validates a TLA Creatives inquiry. Returns { error } or { fields }. */
export function parseInquiry(body) {
  const name = String(body.name || "").trim().slice(0, 120);
  const email = String(body.email || "").trim().slice(0, 200);
  const phone = String(body.phone || "").trim().slice(0, 40);
  const message = String(body.message || "").trim();
  const timeline = String(body.timeline || "").trim();
  const services = Array.isArray(body.services)
    ? body.services.filter((s) => INQUIRY_SERVICES.includes(s))
    : [];
  // Honeypot: real people never see or fill this field.
  const website = String(body.website || "").trim();

  if (!name || !email || !message) {
    return { error: "Please add your name, email, and a few words about what you need." };
  }
  if (!isValidEmail(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (message.length > MAX_MESSAGE) {
    return { error: "That note is a little long. Please keep it under 4,000 characters." };
  }
  if (timeline && !INQUIRY_TIMELINES.includes(timeline)) {
    return { error: "Please choose a valid timeline." };
  }

  return { fields: { name, email, phone, services, timeline, message }, isBot: !!website };
}
