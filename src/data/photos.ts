/**
 * Kuratierte, lizenzfreie Unsplash-Platzhalterfotos (Unsplash-Lizenz –
 * kostenlose kommerzielle Nutzung, keine Zuschreibung verpflichtend).
 * Jede URL wurde vor Einbindung per HTTP-Statuscheck verifiziert.
 * Vollständige Quellenliste: docs/IMAGES.md.
 */

function unsplash(id: string) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80`;
}

function pexels(path: string) {
  return `https://images.pexels.com/photos/${path}?auto=compress&cs=tinysrgb&w=1600`;
}

export const photos = {
  heroCleaningTeam: {
    src: unsplash("photo-1696592877184-ae59bf25fdd4"),
    alt: "Zwei Fensterreiniger mit Schutzausrüstung auf einer Hebebühne reinigen die Glasfassade eines Bürogebäudes",
  },
  windowCleaning: {
    src: unsplash("photo-1746905205773-3ea50c8cd808"),
    alt: "Fensterreiniger säubert eine Glasscheibe mit dem Abzieher",
  },
  buildingFacade: {
    src: unsplash("photo-1540762693098-50320eb8a752"),
    alt: "Moderne Vorhangfassade eines Gewerbegebäudes",
  },
  gymInterior: {
    src: unsplash("photo-1761971974992-6df33df97c3a"),
    alt: "Modernes Fitnessstudio mit Laufbändern und Trainingsgeräten",
  },
  carShowroom: {
    src: unsplash("photo-1777175013302-eaf4b3ef785a"),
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
    src: pexels("9462109/pexels-photo-9462109.jpeg"),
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
    src: pexels("6812461/pexels-photo-6812461.jpeg"),
    alt: "Modernes, helles Behandlungszimmer einer Arztpraxis",
  },
  kitaInterior: {
    src: pexels("8535620/pexels-photo-8535620.jpeg"),
    alt: "Helles, freundliches Gruppenzimmer einer Kita mit bunter Wandgestaltung",
  },
  lawOfficeReception: {
    src: pexels("36631639/pexels-photo-36631639.jpeg"),
    alt: "Elegante, moderne Empfangsfläche einer Kanzlei",
  },
  brightStaircase: {
    src: pexels("6345073/pexels-photo-6345073.jpeg"),
    alt: "Helles, gepflegtes Treppenhaus mit Holzgeländer und Pflanze",
  },
} as const;
