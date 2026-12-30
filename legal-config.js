/**
 * Edge GearLink — Zentrale Impressums-Konfiguration (legal-config.js)
 *
 * Vorteile dieser Datei:
 * 1. Alles an EINER Stelle pflegbar (kein Suchen im grossen HTML-Code).
 * 2. Nur ausgefuellte Felder werden angezeigt! Bleibt z. B. "vatId" leer (""),
 *    wird im Impressum gar keine Steuer-Zeile eingeblendet (kein unfertiger Platzhalter).
 * 3. Anti-Bot / Anti-Google-Schutz: Die Daten stehen nicht im HTML-Text und werden
 *    erst beim Klick auf "Impressum" als geschuetzte Grafik (Canvas) gezeichnet,
 *    sodass weder Google noch Spam-Bots deine Adresse oder E-Mail abgreifen koennen!
 *
 * Tipp gegen Privatadresse im Netz:
 *    In Deutschland bieten legale "Impressums-Services" (z. B. AutorenServices,
 *    Postflex, Anschrift.net) fuer ca. 5 EUR/Monat eine echte ladungsfaehige
 *    c/o-Geschaeftsadresse mit Postweiterleitung an -> einfach unten in "careOf",
 *    "street" und "city" eintragen, dann bleibt deine Privatwohnung 100 % privat!
 */
window.GEARLINK_LEGAL = {
  operator:    "Peter Hütter (GearLinkLab)",
  careOf:      "",                  // Optional: z. B. "c/o Impressum-Service ..."
  street:      "Otterkuhle 17",                  // Deine Strasse + Hausnr. (oder Geschäftsadresse)
  city:        "44795 Bochum",                  // PLZ + Ort, z. B. "12345 Musterstadt"
  countryDe:   "Deutschland",
  countryEn:   "Germany",
  emailUser:   "info",              // Teil VOR dem @ (z. B. "info")
  emailDomain: "gearlinklab.cc",    // Teil NACH dem @ (z. B. "gearlinklab.cc")
  vatId:       "",                  // Optional: USt-IdNr. (DE...) -> leer lassen, solange keine vorhanden!

  // === Preis- & optionale Promo-Steuerung (nur sichtbar, wenn ausgefuellt!) ===
  priceLabel:  "24,95 €",           // Regulaerer Einmalpreis inkl. MwSt. (kein Abo)
  promoCode:   "GearLink20",                  // z. B. "EARLYBIRD" -> leer lassen = keine Promo-Plakette anzeigen
  promoLabel:  "Early Bird 20% off"                   // z. B. "19,95 € (-20 % Early-Bird)"
};
