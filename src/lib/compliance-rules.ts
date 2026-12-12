const RESTRICTED_KEYWORDS = [
  'medicine',
  'prescription',
  'cbd',
  'vape',
  'e-cigarette',
  'weapon',
  'knife',
  'pepper spray',
  'laser pointer',
  'drone',
  'lithium battery over 100wh',
  'radioactive',
  'hazardous',
];

export function isRestricted(keyword: string): boolean {
  const k = keyword.toLowerCase();
  return RESTRICTED_KEYWORDS.some((r) => k.includes(r));
}
