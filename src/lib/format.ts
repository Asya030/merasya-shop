const fmt = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });

/** Cent -> "24,00 €" */
export const euro = (cents: number) => fmt.format(cents / 100);
