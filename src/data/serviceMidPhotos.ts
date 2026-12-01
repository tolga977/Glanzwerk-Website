import { photos } from "@/data/photos";

/**
 * Zweites, unterstützendes Bild im Mittelbereich der Leistungsseiten.
 * August 2026: die Mittelbilder von Praxis-, Treppenhaus-, Glas-/Fenster-
 * und Unterhaltsreinigung wurden von Pexels/Unsplash-Hotlinks auf lokale,
 * lizenzierte Fotos (selbes Bilderpaket wie die Hero-Korrektur) umgestellt.
 * Kanzlei- und Gastronomiereinigung haben mit diesem Paket erstmals ein
 * eigenes Mittelbild erhalten. Kita und Autohaus nutzen weiterhin ihr
 * bisheriges, fachlich passendes Foto aus `@/data/photos`.
 */
export const serviceMidPhotos: Record<string, { src: string; alt: string; caption?: string }> = {
  "bueroreinigung-berlin": {
    src: "/images/leistungen/bueroreinigung-berlin/team-im-buero.webp",
    alt: "Glanzwerk-Mitarbeiter am Reinigungswagen in einem Großraumbüro, im Hintergrund wischt eine Kollegin den Boden",
  },
  "praxisreinigung-berlin": {
    src: "/images/leistungen/praxisreinigung-berlin/mittelbereich.webp",
    alt: "Behandlungsliege und Reinigungsausrüstung in einem Praxisraum",
    caption: "Die Liege wird nach jedem Patienten abgewischt. Die Grundreinigung des restlichen Raums läuft unabhängig davon nach ihrem eigenen Rhythmus.",
  },
  "kita-und-schulreinigung-berlin": photos.kitaInterior,
  "treppenhausreinigung-berlin": {
    src: "/images/leistungen/treppenhausreinigung-berlin/mittelbereich.webp",
    alt: "Wischmopp auf einer gepflegten Granit-Treppenstufe",
    caption: "Naturstein verzeiht keine falsche Chemie. Ein zu aggressives Mittel greift die Oberfläche an, ein zu schwaches lässt Schlieren zurück.",
  },
  "glas-und-fensterreinigung-berlin": {
    src: "/images/leistungen/glas-und-fensterreinigung-berlin/mittelbereich.webp",
    alt: "Reinigung einer großen Glasfassade mit Himmelsspiegelung",
    caption: "Auf einer großen Fassade sieht man jeden Streifen schon aus mehreren Metern Entfernung. Das verlangt ein anderes Werkzeug als das Bürofenster nebenan.",
  },
  "grundreinigung-berlin": {
    src: "/images/leistungen/grundreinigung-berlin/grundreinigung-einscheibenmaschine.webp",
    alt: "Professionelle Grundreinigung eines Bodens mit einer Einscheibenmaschine",
  },
  "autohausreinigung-berlin": photos.carShowroom,
  "unterhaltsreinigung-berlin": {
    src: "/images/leistungen/unterhaltsreinigung-berlin/team-im-einsatz.webp",
    alt: "Glanzwerk-Mitarbeiterin im Büro, im Hintergrund reinigt ein Kollege den Boden",
  },
  "gebaeudereinigung-berlin": {
    src: "/images/leistungen/gebaeudereinigung-berlin/team-vor-ort.webp",
    alt: "Glanzwerk-Mitarbeiter im Büro eines Kunden, im Hintergrund wischt ein Kollege den Boden",
  },
  "kanzleireinigung-berlin": {
    src: "/images/leistungen/kanzleireinigung-berlin/mitarbeiterin-schreibtisch.webp",
    alt: "Glanzwerk-Mitarbeiterin wischt mit Mikrofasertuch und Sprühflasche eine Tischplatte",
    caption: "Schreibtisch und Ablage werden mitgereinigt, nicht nur der Boden darunter. Akten und Unterlagen auf dem Tisch bleiben dabei unangetastet.",
  },
  "gastronomiereinigung-berlin": {
    src: "/images/leistungen/gastronomiereinigung-berlin/mittelbereich.webp",
    alt: "Blitzsaubere Edelstahlflächen in einer professionellen Gastronomieküche",
    caption: "Edelstahl zeigt jeden Fingerabdruck und jeden Fettfilm sofort. In einer Küche, die regelmäßig kontrolliert wird, kein kosmetisches Detail.",
  },
};
