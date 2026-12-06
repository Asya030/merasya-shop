// Kontaktdaten kommen aus der .env-Datei (siehe .env.example).
export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'hallo@merasya.de';
export const INSTAGRAM = import.meta.env.VITE_INSTAGRAM || 'merasya';
export const TIKTOK = import.meta.env.VITE_TIKTOK || 'merasya';
export const FORMSPREE_ID: string | undefined = import.meta.env.VITE_FORMSPREE_ID || undefined;

// Preis-Hinweis. Als Kleinunternehmerin (§ 19 UStG) z. B.: "Endpreis, keine USt. gem. § 19 UStG".
// Wenn du Umsatzsteuer berechnest: "inkl. MwSt.". Bitte mit Finanzamt/Steuerberatung klären.
export const PRICE_NOTE = import.meta.env.VITE_PRICE_NOTE || 'Endpreis, keine USt. gem. § 19 UStG';
