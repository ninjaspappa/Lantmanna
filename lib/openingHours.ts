// Öppettider för Fjärås Lantmanna — butiken.
export const openingHours = {
  mondayToFriday: '06:30–18:00',
  saturday: '09:00–16:00',
  sunday: '10:00–15:00',
} as const;

export type OpeningHours = typeof openingHours;

// Verkstadens öppettider (småmaskinsservice). Stängd helger.
export const workshopHours = {
  mondayToFriday: '08:00–17:00',
} as const;

// Stängt alla röda dagar samt dessa aftnar och svenska standarddagar.
export const closedSpecialDays = [
  'Nyårsdagen',
  'Trettondedag jul',
  'Långfredagen',
  'Påskafton',
  'Påskdagen',
  'Annandag påsk',
  'Första maj',
  'Kristi himmelsfärdsdag',
  'Pingstdagen',
  'Sveriges nationaldag (6 juni)',
  'Midsommarafton',
  'Midsommardagen',
  'Alla helgons dag',
  'Julafton',
  'Juldagen',
  'Annandag jul',
  'Nyårsafton',
] as const;

// Tillfälliga öppettider — kampanjer, helgperioder eller andra avvikelser.
// Sätt till null när perioden är över.
export type SpecialDay = {
  label: string; // t.ex. "Julafton" eller "Tisdag 29/12"
  hours: string; // "stängt", "10–15", "jouröppet från kl. 9" osv.
};

export const temporaryHours: {
  title: string;
  period: string;
  days: SpecialDay[];
  note?: string;
} | null = {
  title: 'Jul & nyår 2026/2027',
  period: 'Avvikande öppettider',
  days: [
    { label: 'Julafton (tors 24/12)', hours: 'Stängt' },
    { label: 'Juldagen (fre 25/12)', hours: 'Stängt' },
    { label: 'Annandag jul (lör 26/12)', hours: 'Stängt' },
    { label: 'Tisdag 29/12', hours: 'Inventering från kl. 9 — jouröppet' },
    { label: 'Nyårsafton (tors 31/12)', hours: 'Stängt' },
    { label: 'Nyårsdagen (fre 1/1)', hours: 'Stängt' },
    { label: 'Trettondedag jul (ons 6/1)', hours: '10:00–15:00' },
  ],
  note: 'Övriga dagar — ordinarie öppettider.',
};
