/** Section order on the home page and the links the header renders from it. */
export const navLinks = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navLinks)[number]["id"] | "engineering";

export const sections: Record<SectionId, { index: string; eyebrow: string }> = {
  work: { index: "01", eyebrow: "Selected work" },
  engineering: { index: "02", eyebrow: "Engineering mobile products" },
  experience: { index: "03", eyebrow: "Experience" },
  skills: { index: "04", eyebrow: "Skills" },
  about: { index: "05", eyebrow: "About" },
  contact: { index: "06", eyebrow: "Contact" },
};
