export const DISCIPLINES = [
  "Photography",
  "Videography",
  "Hair & Makeup",
  "Styling",
  "Design",
  "Copywriting",
  "Modeling",
  "Performance",
  "Music",
  "Other",
];

export const HEARD_FROM = [
  "Instagram",
  "Facebook",
  "A friend or member",
  "An event at The Local Archive",
  "Other",
];

export const INTEREST_AREAS = [
  "Joining The Collection",
  "Getting hired for brand work",
  "Studio time",
  "Events and Member Nights",
  "Bright Winter team competition",
];

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
