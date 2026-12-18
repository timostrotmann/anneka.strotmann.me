export const email = 'anneka@strotmann.me';
export const mailto = (subject: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}`;

export const venue = {
  name: 'Center Stage',
  streetAddress: 'Bahnhofstraße 15',
  postalCode: '91325',
  addressLocality: 'Adelsdorf',
};
export const centerStageAddress = `${venue.streetAddress}, ${venue.postalCode} ${venue.addressLocality}`;

export const courses = [
  {
    name: 'Jumping',
    serviceType: 'Jumping auf dem Trampolin',
    id: 'jumping',
    location: `Wir trainieren im ${venue.name} in ${venue.addressLocality}. Du kannst auch online mitmachen. Dafür brauchst du ein eigenes Trampolin.`,
    bring: ['Handtuch', 'Wasser', 'saubere Turnschuhe', 'für die Online-Teilnahme ein eigenes Trampolin'],
    question: 'Was, wenn ich noch nie auf einem Trampolin war?',
    focus: 'Ausdauer & Rhythmus',
    description: 'Beim Jumping springen wir auf dem Trampolin im Takt der Musik. Wir starten mit einfachen Schritten und setzen sie nach und nach zu kleinen Choreografien zusammen.',
    starter: 'Für die ersten Runden reicht es, wenn du leicht mitwippst. Ich zeige dir jeden Schritt und du entscheidest, wie intensiv du mitspringst.',
  },
];

export const hasMultipleCourses = courses.length > 1;
