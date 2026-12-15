/**
 * Kuratierte, lizenzfreie Unsplash-Platzhalterfotos (Unsplash-Lizenz –
 * kostenlose kommerzielle Nutzung, keine Zuschreibung verpflichtend).
 * Jede URL wurde vor Einbindung per HTTP-Statuscheck verifiziert.
 * Vollständige Quellenliste: docs/IMAGES.md.
 */

export const photos = {
  heroCleaningTeam: {
    src: "/images/stock/fassadenreinigung-hebebuehne.webp",
    alt: "Zwei Fensterreiniger mit Schutzausrüstung auf einer Hebebühne reinigen die Glasfassade eines Bürogebäudes",
  },
  windowCleaning: {
    src: "/images/stock/fensterreinigung-abzieher.webp",
    alt: "Fensterreiniger säubert eine Glasscheibe mit dem Abzieher",
  },
  buildingFacade: {
    src: "/images/stock/glasfassade-gewerbegebaeude.webp",
    alt: "Moderne Vorhangfassade eines Gewerbegebäudes",
  },
  gymInterior: {
    src: "/images/stock/fitnessstudio.webp",
    alt: "Modernes Fitnessstudio mit Laufbändern und Trainingsgeräten",
  },
  carShowroom: {
    src: "/images/stock/autohaus-ausstellungsraum.webp",
    alt: "Autohaus-Ausstellungsraum mit mehreren Fahrzeugen",
  },
  cleaningEquipment: {
    src: "/images/team/reinigungswagen.webp",
    alt: "Mitarbeiterin von Glanzwerk im Firmen-T-Shirt mit Wischmopp am Reinigungswagen",
  },
  teamGroup: {
    src: "/images/team/glanzwerk-team.webp",
    alt: "Inhaber Tolga Doguc mit drei Mitarbeitenden von Glanzwerk in Firmen-T-Shirts",
  },
  teamPortrait: {
    src: "/images/team/team-portraet.webp",
    alt: "Drei Mitarbeitende von Glanzwerk in weißen Firmen-T-Shirts",
  },
  ownerAtDesk: {
    src: "/images/team/inhaber-schreibtisch.webp",
    alt: "Tolga Doguc, Inhaber von Glanzwerk, am Schreibtisch mit Laptop",
  },
  employeeAtDesk: {
    src: "/images/team/mitarbeiterin-tisch.webp",
    alt: "Mitarbeiterin von Glanzwerk im schwarzen Firmen-T-Shirt reinigt lächelnd einen Glastisch",
  },
  routineCleaningTeam: {
    src: "/images/stock/unterhaltsreinigung-regal.webp",
    alt: "Reinigungskraft staubt ein Regal in einem gepflegten Raum ab",
  },
  /**
   * Lizenziertes Adobe-Stock-Foto (August 2026, vom Betreiber bereitgestellt),
   * lokal ausgeliefert statt über eine Bilddatenbank-URL.
   *
   * Bewusst als eigener Eintrag statt als Ersatz für `routineCleaningTeam`:
   * jener Eintrag hängt zusätzlich am Mittelteil der Unterhaltsreinigungs-Seite
   * (`serviceMidPhotos.ts`). Ein Austausch dort war nicht beauftragt und
   * wäre bei einer direkten Überschreibung stillschweigend mitgelaufen.
   */
  teamBriefing: {
    src: "/images/startseite/team-im-buero.webp",
    alt: "Glanzwerk-Mitarbeiter mit verschränkten Armen in einem Büro, im Hintergrund reinigt ein Kollege den Boden",
  },
  processRequest: {
    src: "/images/startseite/prozess-01-anfrage.webp",
    alt: "Mann telefoniert in einem hellen Büro, daneben Symbole für Anfrage, Telefon, E-Mail und Nachricht",
  },
  processRequirements: {
    src: "/images/startseite/prozess-02-anforderungen.webp",
    alt: "Mitarbeiter mit Tablet bespricht mit einer Kundin in einem Büro die zu reinigenden Flächen",
  },
  processOffer: {
    src: "/images/startseite/prozess-03-angebot.webp",
    alt: "Zwei Personen besprechen ein Reinigungsangebot auf einem Tablet",
  },
  processCleaning: {
    src: "/images/startseite/prozess-04-reinigung.webp",
    alt: "Reinigungskraft wischt in Arbeitskleidung einen Schreibtisch, im Hintergrund reinigt ein Kollege den Boden mit einer Maschine",
  },
  medicalPracticeInterior: {
    src: "/images/stock/arztpraxis-behandlungszimmer.webp",
    alt: "Modernes, helles Behandlungszimmer einer Arztpraxis",
  },
  kitaInterior: {
    src: "/images/stock/kita-gruppenraum.webp",
    alt: "Helles, freundliches Gruppenzimmer einer Kita mit bunter Wandgestaltung",
  },
  lawOfficeReception: {
    src: "/images/stock/kanzlei-empfang.webp",
    alt: "Elegante, moderne Empfangsfläche einer Kanzlei",
  },
  brightStaircase: {
    src: "/images/stock/treppenhaus-hell.webp",
    alt: "Helles, gepflegtes Treppenhaus mit Holzgeländer und Pflanze",
  },
} as const;
