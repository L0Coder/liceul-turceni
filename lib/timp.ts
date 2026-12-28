/** Data de azi în România, ca „2027-01-18” (serverul poate avea alt fus orar). */
export const aziRO = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Bucharest" }).format(new Date());

/** O etapă e încheiată din ziua de după ultima ei zi. */
export const incheiata = (pana: string | undefined, azi: string) => Boolean(pana && pana < azi);
