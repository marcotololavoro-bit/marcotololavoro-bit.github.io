// The "record" section on the About page. Keep it factual and short.
export const CV = {
  education: [
    { what: 'BSc Economics and Finance', where: 'University of Turin', when: 'Graduating 2027' },
  ],
  experience: [
    { what: 'Steward and security officer', where: 'C2C and Randstad, Milan', when: 'Ongoing', note: 'Event security and crowd management, alongside full-time study.' },
  ],
  organisations: [
    { what: 'Lead', where: 'Starting Finance', when: 'Ongoing' },
    { what: 'Associate', where: 'JEUnito (Junior Enterprise)', when: 'Ongoing' },
  ],
  // Add certifications as you complete them, e.g. Bloomberg Market Concepts.
  certifications: [] as { what: string; where: string; when: string }[],
};
