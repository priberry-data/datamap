// "What this means" lines for India's Digital Personal Data Protection Act 2023 (DPDP) and the EU GDPR.
// Short, general and not legal advice. The DPDP section numbers and wording were checked against the official text
// below (22 Dec 2026). The GDPR article numbers were not re-checked against EUR-Lex, which refused automated reading.
export const LAW_SOURCES = Object.freeze({
  dpdp: "https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf",
  gdpr: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
});

export const NOT_LEGAL_ADVICE = "Not legal advice. A general note on what each kind of data means under India's DPDP Act 2023 and the EU GDPR; the DPDP Act's duties start in phases under the DPDP Rules 2025, so check which apply to you today, and ask a lawyer about your own app.";

// One line per category. Both laws apply to the same data in different ways; each line names the duty that bites first.
export const LAW_LINES = Object.freeze({
  email: "Personal data under both laws. You need a lawful reason to keep it, must protect it with reasonable security safeguards (DPDP s.8(5); GDPR Art. 32) and must report a leak (DPDP s.8(6): the Data Protection Board and each person; GDPR Art. 33: the authority within 72 hours).",
  phone: "Personal data under both laws, with the same duties as email: a lawful reason, reasonable safeguards (DPDP s.8(5); GDPR Art. 32) and breach notice (DPDP s.8(6); GDPR Art. 33-34).",
  name: "Personal data under both laws once it identifies someone. On its own it is lower risk; next to an email, phone or address it is the core of a profile.",
  address: "Personal data under both laws. A leaked home address puts people at physical risk, which weighs in how a regulator sees the breach.",
  dob: "Personal data under both laws. It also tells you who is a child: DPDP s.9 needs verifiable parental consent for anyone under 18, and GDPR Art. 8 sets rules for children's consent online.",
  gov_id: "Personal data under both laws and among the most harmful to leak. Aadhaar numbers also fall under the Aadhaar Act's own rules on storing and showing them; GDPR Art. 87 lets EU countries set extra conditions for national ID numbers.",
  payment: "Personal data under both laws, and card numbers also fall under the card networks' PCI DSS rules. Keep only what a payment provider gives back (such as the last 4 digits), never full card numbers.",
  health: "Personal data under DPDP, which has no separate class for it. Under GDPR it is special category data (Art. 9): processing it is forbidden unless one of the listed conditions, such as explicit consent, applies.",
  location: "Personal data under both laws when it is tied to a person; precise location shows where someone lives, works and goes.",
  credential: "Passwords and tokens let someone take over accounts, so a leak of them is a personal data breach under both laws (DPDP s.8(6); GDPR Art. 33). Store passwords only as strong hashes, and never let the browser read tokens of other users.",
  api_key: "API keys are not personal data, but a leaked key can open everything else, including personal data, and leaves you with the bill. Treat it like a password: rotate it if anyone could read it.",
  message: "Chat messages are personal data under both laws and often hold more (health, money, other people). Under GDPR their content may include special category data (Art. 9).",
  photo: "Photos of people are personal data under both laws. Under GDPR, photos processed to identify someone by their face are biometric data, a special category (Art. 9).",
  ip: "Personal data under GDPR (an online identifier, Recital 30 and Art. 4(1)) and under DPDP when it can identify someone. Keep it only as long as you need it.",
});

// For the categories found, most harmful first.
export function lawLinesFor(categories) {
  return categories.filter((c) => Object.hasOwn(LAW_LINES, c)).map((c) => ({ category: c, text: LAW_LINES[c] }));
}
