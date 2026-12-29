/**
 * Plánovaná návštěva Gurudeva v ČR (květen 2027) — hlavní vypínač.
 *
 * 12/2026: návštěva se téměř jistě neuskuteční, takže je všechno, co ji
 * oznamuje, schované — texty, formulář zájmu (Brevo) i odkazy zůstávají
 * v kódu, jen se nevykreslují. Přepínač řídí:
 *   - AnnouncementBar.tsx  — horní lišta na všech stránkách
 *   - Hero.tsx             — odstavec + "Registrovat zájem" vpravo dole v hero
 *   - EventsSection.tsx    — karta "2027 · Příjezd Gurudeva do ČR"
 *   - about/AboutContent   — věta o přípravě návštěvy (gurudevP3)
 *
 * Při znovuzapnutí vrátit i výchozí --announce-h v globals.css na 40px
 * (jinak lišta překryje Navbar do doby, než se stránka hydratuje).
 */
export const GURUDEV_VISIT_ANNOUNCED = false
