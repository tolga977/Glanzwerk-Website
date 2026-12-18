export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface ArticleImage {
  src: string;
  alt: string;
}

export interface Article {
  slug: string;
  title: string;
  metaDescription: string;
  excerpt: string;
  intro: string;
  sections: ArticleSection[];
  relatedServiceSlugs: string[];
  category: string;
  image: ArticleImage;
  publishedOn: string;
  updatedOn?: string;
}

export const articles: Article[] = [
  {
    slug: "was-kostet-gebaeudereinigung",
    publishedOn: "2026-12-15",
    title: "Was kostet eine Gebäudereinigung in Berlin?",
    metaDescription:
      "Welche Faktoren den Preis einer gewerblichen Gebäudereinigung in Berlin beeinflussen und worauf Sie bei Angeboten achten sollten.",
    excerpt:
      "Fläche, Häufigkeit und Ausstattung bestimmen den Preis – ein Überblick über die wichtigsten Kostenfaktoren.",
    intro:
      "Eine pauschale Antwort auf „Was kostet Gebäudereinigung?“ gibt es nicht – zu unterschiedlich sind Objekte, Anforderungen und Reinigungsrhythmen. Die folgenden Faktoren bestimmen jedoch in der Praxis den größten Teil des Preises.",
    sections: [
      {
        heading: "Fläche und Bodenart",
        paragraphs: [
          "Die Grundfläche ist der wichtigste Kostentreiber, da sie direkt die benötigte Reinigungszeit bestimmt. Hartböden lassen sich in der Regel schneller reinigen als Teppichböden, die zusätzlichen Aufwand etwa durch Staubsaugen erfordern.",
        ],
      },
      {
        heading: "Reinigungshäufigkeit",
        paragraphs: [
          "Wird ein Objekt mehrmals pro Woche gereinigt, sinkt meist der Preis pro Einsatz, da sich Anfahrt und Grundorganisation auf mehr Termine verteilen. Gleichzeitig steigt natürlich der Gesamtaufwand pro Monat, da öfter gereinigt wird.",
        ],
      },
      {
        heading: "Sanitärbereiche und Küchen",
        paragraphs: [
          "Toiletten und Küchen benötigen zusätzliche Zeit für Hygiene- und Detailarbeiten und wirken sich entsprechend auf den Preis aus. Bei mehreren Küchen kommt häufig ein kleiner Zuschlag hinzu.",
        ],
      },
      {
        heading: "Mindestpreis und Fahrtkosten",
        paragraphs: [
          "Sehr kleine Objekte unterschreiten selten einen Mindestpreis pro Einsatz, da Anfahrt, Rüstzeit und Grundorganisation unabhängig von der Fläche anfallen. Eine Fahrtkostenpauschale ist bei den meisten Anbietern üblich.",
        ],
      },
      {
        heading: "Ein Rechenbeispiel zur Orientierung",
        paragraphs: [
          "Für ein 300 m² großes Büro mit einer Küche, drei Sanitärbereichen und dreimal wöchentlicher Reinigung kommt der Glanzwerk-Preisrechner auf rund 1.225 € netto im Monat. Ein kleineres Objekt mit selteneren Intervallen liegt entsprechend darunter, ein größeres Objekt mit täglicher Reinigung und mehreren Sanitärbereichen darüber.",
          "Diese Zahl ersetzt keine individuelle Berechnung, zeigt aber die Größenordnung, in der sich die meisten Gewerbeobjekte bewegen.",
        ],
      },
      {
        heading: "Wie Sie eine realistische erste Einschätzung erhalten",
        paragraphs: [
          "Ein Preisrechner kann auf Basis von Fläche, Bodenart und Häufigkeit eine erste, unverbindliche Richtpreis-Schätzung liefern. Für ein verbindliches Angebot lohnt sich anschließend eine kurze Objektbesichtigung, da sich Details wie Zugänglichkeit oder besondere Anforderungen erst vor Ort klären lassen.",
        ],
      },
    ],
    relatedServiceSlugs: ["gebaeudereinigung-berlin", "unterhaltsreinigung-berlin"],
    category: "Kosten",
    image: {
      src: "/images/wissen/was-kostet-gebaeudereinigung.webp",
      alt: "Illustration eines nachdenklichen Geschäftsmanns umgeben von Euro-Zeichen, Fragezeichen und einem Taschenrechner",
    },
  },
  {
    slug: "wie-oft-buero-reinigen",
    publishedOn: "2026-12-15",
    title: "Wie oft sollte ein Büro in Berlin gereinigt werden?",
    metaDescription:
      "Wie häufig ein Büro gereinigt werden sollte, hängt von Mitarbeiterzahl, Publikumsverkehr und Nutzung ab – eine praktische Orientierung.",
    excerpt:
      "Von einmal wöchentlich bis täglich: Wie Sie den passenden Reinigungsrhythmus für Ihr Büro finden.",
    intro:
      "Es gibt keine gesetzlich vorgeschriebene Reinigungsfrequenz für Büros – die passende Häufigkeit richtet sich nach der tatsächlichen Nutzung. Diese Orientierungspunkte helfen bei der Einschätzung.",
    sections: [
      {
        heading: "Kleine Büros mit wenig Publikumsverkehr",
        paragraphs: [
          "Für kleinere Teams ohne regelmäßigen Kundenbesuch reicht häufig eine wöchentliche Unterhaltsreinigung aus, ergänzt um eine Grundreinigung in größeren Abständen.",
        ],
      },
      {
        heading: "Büros mit Kundenverkehr",
        paragraphs: [
          "Empfangsbereiche und Besprechungsräume, die regelmäßig von Kunden oder Mandanten besucht werden, profitieren von einer häufigeren Reinigung – etwa zwei- bis dreimal pro Woche –, damit der erste Eindruck stets stimmt.",
        ],
      },
      {
        heading: "Größere Bürolandschaften",
        paragraphs: [
          "Bei vielen Mitarbeitenden auf gleicher Fläche steigt die Verschmutzung schneller, insbesondere in Teeküchen und Sanitärbereichen. Hier ist häufig eine tägliche Reinigung der stark frequentierten Bereiche sinnvoll, auch wenn Einzelbüros seltener gereinigt werden.",
        ],
      },
      {
        heading: "Ein guter Ausgangspunkt",
        paragraphs: [
          "Wer unsicher ist, startet meist am besten mit einem moderaten Rhythmus – etwa zweimal wöchentlich – und passt die Häufigkeit nach den ersten Wochen an die tatsächliche Erfahrung an. Ein Wechsel des Rhythmus ist in der Regel problemlos möglich.",
        ],
      },
    ],
    relatedServiceSlugs: ["bueroreinigung-berlin", "unterhaltsreinigung-berlin"],
    category: "Reinigungsintervalle",
    image: {
      src: "/images/wissen/wie-oft-buero-reinigen.webp",
      alt: "Illustration eines nachdenklichen Mannes vor einer Tafel mit Reinigungssymbolen, im Hintergrund eine Reinigungskraft beim Wischen",
    },
  },
  {
    slug: "unterhaltsreinigung-oder-grundreinigung",
    publishedOn: "2026-12-15",
    title: "Unterhaltsreinigung oder Grundreinigung in Berlin – was ist der Unterschied?",
    metaDescription:
      "Der Unterschied zwischen Unterhalts- und Grundreinigung und wann welche Leistung sinnvoll ist.",
    excerpt:
      "Zwei Begriffe, die häufig verwechselt werden – und wann Sie welche Leistung benötigen.",
    intro:
      "Unterhalts- und Grundreinigung werden oft in einem Atemzug genannt, decken aber unterschiedliche Bedürfnisse ab. Der Unterschied liegt vor allem im Rhythmus und in der Intensität.",
    sections: [
      {
        heading: "Unterhaltsreinigung: die wiederkehrende Pflege",
        paragraphs: [
          "Die Unterhaltsreinigung sorgt in einem festen Rhythmus – etwa wöchentlich oder täglich – dafür, dass ein Objekt gleichbleibend gepflegt bleibt. Sie ist auf Wiederholung ausgelegt und verhindert, dass sich Verschmutzung überhaupt erst aufbaut.",
        ],
      },
      {
        heading: "Grundreinigung: die einmalige Intensivreinigung",
        paragraphs: [
          "Die Grundreinigung ist ein einmaliger, intensiver Einsatz, der auch schwer zugängliche Bereiche wie Fugen oder Sockelleisten einbezieht. Typische Anlässe sind Neubezug, die Zeit nach Bauarbeiten oder eine jährliche Auffrischung.",
        ],
      },
      {
        heading: "Warum beide sich ergänzen",
        paragraphs: [
          "In der Praxis funktionieren beide Leistungen am besten im Zusammenspiel: Eine Grundreinigung schafft einen sauberen Ausgangspunkt, die anschließende Unterhaltsreinigung hält dieses Niveau im laufenden Betrieb.",
        ],
      },
      {
        heading: "Welche Leistung Sie zuerst brauchen",
        paragraphs: [
          "Bei Neubezug oder nach längerer Zeit ohne professionelle Reinigung empfiehlt sich meist zunächst eine Grundreinigung. Für bereits gepflegte, regelmäßig genutzte Objekte reicht in der Regel der direkte Einstieg in die Unterhaltsreinigung.",
        ],
      },
    ],
    relatedServiceSlugs: ["unterhaltsreinigung-berlin", "grundreinigung-berlin"],
    category: "Reinigungsarten",
    image: {
      src: "/images/wissen/unterhaltsreinigung-oder-grundreinigung.webp",
      alt: "Gegenüberstellung von Wischen mit einem Mopp und intensiver Bodenreinigung mit einer Einscheibenmaschine",
    },
  },
  {
    slug: "reinigung-arztpraxen",
    publishedOn: "2026-12-15",
    title: "Reinigung in Berliner Arztpraxen: Worauf es ankommt",
    metaDescription:
      "Was bei der Reinigung von Arztpraxen besonders wichtig ist – von Terminplanung bis Flächenhygiene.",
    excerpt:
      "Warte-, Empfangs- und Behandlungsräume stellen besondere Anforderungen – ein Überblick.",
    intro:
      "Praxisräume werden täglich von Patienten und Personal genutzt, oft in engem Zeittakt. Eine gute Praxisreinigung berücksichtigt das in Planung und Durchführung.",
    sections: [
      {
        heading: "Terminplanung ohne Betriebsstörung",
        paragraphs: [
          "Reinigungstermine sollten sich an Sprechzeiten orientieren – etwa in der Mittagspause, früh vor Praxisöffnung oder nach Praxisschluss –, damit der Praxisbetrieb nicht unterbrochen wird.",
        ],
      },
      {
        heading: "Fokus auf Warte- und Empfangsbereiche",
        paragraphs: [
          "Diese Flächen werden von den meisten Patienten wahrgenommen und sollten entsprechend regelmäßig gereinigt werden – inklusive Kontaktflächen wie Türgriffen, Stuhllehnen und Anmeldetresen.",
        ],
      },
      {
        heading: "Klare Abgrenzung zur medizinischen Aufbereitung",
        paragraphs: [
          "Die allgemeine Flächenreinigung und -desinfektion durch einen Reinigungsdienstleister ersetzt nicht die medizinische Aufbereitung von Instrumenten, für die eigene Vorgaben und geschultes Praxispersonal zuständig bleiben. Eine klare Abgrenzung der Zuständigkeiten sollte vorab besprochen werden.",
        ],
      },
      {
        heading: "Diskretion und feste Ansprechpartner",
        paragraphs: [
          "Da Praxisräume sensible Bereiche umfassen, sind feste, vertraute Reinigungsteams einem ständigen Personalwechsel vorzuziehen.",
        ],
      },
    ],
    relatedServiceSlugs: ["praxisreinigung-berlin", "grundreinigung-berlin"],
    category: "Praxisreinigung",
    image: {
      src: "/images/wissen/reinigung-arztpraxen.webp",
      alt: "Illustration einer Reinigungskraft, die eine Behandlungsliege in einer Arztpraxis desinfiziert",
    },
  },
  {
    slug: "glasreinigung-tipps",
    publishedOn: "2026-12-15",
    title: "Glasreinigung in Berlin: So bleiben Fenster und Fassaden lange sauber",
    metaDescription:
      "Praktische Hinweise zur Glas- und Fensterreinigung für Gewerbeobjekte – Rhythmus, Witterung und typische Problembereiche.",
    excerpt:
      "Warum ein regelmäßiger Rhythmus wichtiger ist als eine einzelne Intensivreinigung.",
    intro:
      "Glasflächen zeigen Verschmutzung schneller und sichtbarer als die meisten anderen Oberflächen. Ein paar grundlegende Punkte helfen, das Ergebnis länger zu erhalten.",
    sections: [
      {
        heading: "Regelmäßigkeit schlägt Intensität",
        paragraphs: [
          "Wer Fenster nur einmal im Jahr reinigen lässt, riskiert hartnäckige Kalk- und Wasserflecken, die sich nur mit deutlich mehr Aufwand entfernen lassen. Ein gleichmäßiger Rhythmus – abgestimmt auf Lage und Witterung – hält den Aufwand pro Termin geringer.",
        ],
      },
      {
        heading: "Wetterabhängigkeit einplanen",
        paragraphs: [
          "Starker Regen oder Frost kurz vor einem Reinigungstermin kann das Ergebnis wieder zunichtemachen. Eine gewisse Flexibilität beim Termin sorgt für ein dauerhaft besseres Ergebnis als ein starr festgelegtes Datum.",
        ],
      },
      {
        heading: "Fingerabdrücke und Kontaktflächen",
        paragraphs: [
          "Glastrennwände, Eingangstüren und Vitrinen im Innenbereich verschmutzen durch Berührung besonders schnell und benötigen daher oft einen anderen, häufigeren Rhythmus als Außenfenster.",
        ],
      },
      {
        heading: "Höhere Stockwerke und Fassaden",
        paragraphs: [
          "Bei mehrgeschossigen Objekten ist die Zugänglichkeit ein entscheidender Faktor für Aufwand und Ausrüstung. Eine kurze Objektbesichtigung vorab klärt, welche Technik für Ihre Fassade sinnvoll ist.",
        ],
      },
    ],
    relatedServiceSlugs: ["glas-und-fensterreinigung-berlin"],
    category: "Glas & Fenster",
    image: {
      src: "/images/wissen/glasreinigung-tipps.webp",
      alt: "Illustration eines Fensterreinigers mit Abzieher vor einer Glasfront mit Blick auf die Berliner Skyline",
    },
  },
  {
    slug: "buerohygiene-massnahmen",
    publishedOn: "2026-12-15",
    title: "Bürohygiene in Berlin: Einfache Maßnahmen mit großer Wirkung",
    metaDescription:
      "Welche Hygienemaßnahmen im Büroalltag den größten Unterschied machen – jenseits der reinen Reinigungsfrequenz.",
    excerpt:
      "Hygiene im Büro ist mehr als Reinigungsfrequenz – diese Punkte machen im Alltag den größten Unterschied.",
    intro:
      "Ein hygienisch gepflegtes Büro entsteht nicht nur durch professionelle Reinigung, sondern auch durch ein paar einfache organisatorische Maßnahmen im Arbeitsalltag.",
    sections: [
      {
        heading: "Kontaktflächen im Blick behalten",
        paragraphs: [
          "Türgriffe, Lichtschalter, Kaffeemaschinen und Aufzugstasten werden von vielen Personen berührt und verdienen entsprechend regelmäßige Aufmerksamkeit – auch zwischen den regulären Reinigungsterminen.",
        ],
      },
      {
        heading: "Verbrauchsmaterial nicht vergessen",
        paragraphs: [
          "Ausreichend Seife, Papierhandtücher und Hygieneartikel in Sanitärbereichen sind eine einfache, aber häufig unterschätzte Voraussetzung für gelebte Hygiene im Büroalltag.",
        ],
      },
      {
        heading: "Teeküchen als Schwachstelle",
        paragraphs: [
          "Gemeinschaftsküchen werden von vielen Mitarbeitenden genutzt und verschmutzen entsprechend schnell. Eine klare Regelung, wer für das Ausräumen der Spülmaschine oder das Wegwerfen abgelaufener Lebensmittel zuständig ist, entlastet die reine Reinigung.",
        ],
      },
      {
        heading: "Zusammenspiel von Team und Reinigungsdienst",
        paragraphs: [
          "Die beste Reinigungsfrequenz nützt wenig, wenn im Team keine grundlegende Rücksicht auf gemeinsam genutzte Flächen herrscht. Kurze, klare Absprachen zwischen Unternehmen und Reinigungsdienstleister helfen, Zuständigkeiten sauber zu trennen.",
        ],
      },
    ],
    relatedServiceSlugs: ["bueroreinigung-berlin", "unterhaltsreinigung-berlin"],
    category: "Bürohygiene",
    image: {
      src: "/images/wissen/buerohygiene-massnahmen.webp",
      alt: "Illustration mit Desinfektionsmittel und Hygiene-Symbolen für Fenster, Türgriff und Mülleimer im Büro",
    },
  },
  {
    slug: "nachhaltige-gebaeudereinigung",
    publishedOn: "2026-12-15",
    title: "Nachhaltige Gebäudereinigung in Berlin: Was Unternehmen wirklich bewirken können",
    metaDescription:
      "Welche konkreten, nachvollziehbaren Maßnahmen bei der gewerblichen Gebäudereinigung tatsächlich zu weniger Chemie- und Ressourcenverbrauch führen.",
    excerpt:
      "Keine Siegel, keine Marketingversprechen – sondern nachvollziehbare Handgriffe, die im Reinigungsalltag wirklich einen Unterschied machen.",
    intro:
      "„Nachhaltige Reinigung“ wird oft als Marketingbegriff verwendet, ohne dass klar wird, was konkret dahintersteckt. Dabei lässt sich der ökologische Fußabdruck einer gewerblichen Reinigung mit wenigen, klar benennbaren Maßnahmen spürbar senken – ohne Abstriche beim Reinigungsergebnis.",
    sections: [
      {
        heading: "Dosierung ist der größte Hebel",
        paragraphs: [
          "Der mit Abstand größte Einflussfaktor ist die korrekte Dosierung von Reinigungsmitteln. Überdosierung schadet weder sichtbar der Reinigungsleistung noch fällt sie Kunden auf – verursacht aber unnötigen Verbrauch und in vielen Fällen sogar schlechter abtrocknende, streifenanfälligere Flächen. Eine Dosierung nach Herstellerangabe statt „nach Gefühl“ ist die wirksamste Einzelmaßnahme.",
        ],
      },
      {
        heading: "Mikrofaser statt Einwegmaterial",
        paragraphs: [
          "Mikrofasertücher und -mopps nehmen Schmutz und Feuchtigkeit strukturbedingt besser auf als klassische Baumwolltücher und kommen dadurch mit weniger Reinigungsmittel aus. Da sie mehrfach waschbar sind, reduzieren sie zusätzlich den laufenden Materialverbrauch gegenüber Einwegprodukten.",
        ],
      },
      {
        heading: "Reinigungsintervalle am tatsächlichen Bedarf ausrichten",
        paragraphs: [
          "Eine pauschale Maximalreinigung unabhängig von der tatsächlichen Nutzung verbraucht unnötig Wasser, Material und Zeit. Wird der Rhythmus stattdessen an die reale Frequentierung eines Objekts angepasst, sinkt der Ressourcenverbrauch, ohne dass die hygienische Qualität leidet.",
        ],
      },
      {
        heading: "Produktauswahl mit Augenmaß",
        paragraphs: [
          "Nicht jede Fläche benötigt das stärkste verfügbare Mittel. Eine differenzierte Produktauswahl nach tatsächlichem Verschmutzungsgrad und Material schont Oberflächen und reduziert den Einsatz aggressiver Chemikalien auf die Fälle, in denen sie wirklich notwendig sind.",
        ],
      },
      {
        heading: "Was das für Ihr Unternehmen bedeutet",
        paragraphs: [
          "Fragen Sie Ihren Reinigungsdienstleister gezielt nach diesen vier Punkten statt nach Siegeln oder Zertifikaten, die für kleinere Dienstleister oft unverhältnismäßig aufwendig zu erwerben sind. Konkrete Antworten zu Dosierung, Materialeinsatz und Rhythmus verraten mehr über die tatsächliche Praxis als ein Logo auf der Website.",
        ],
      },
    ],
    relatedServiceSlugs: ["unterhaltsreinigung-berlin", "gebaeudereinigung-berlin"],
    category: "Nachhaltigkeit",
    image: {
      src: "/images/wissen/nachhaltige-gebaeudereinigung.webp",
      alt: "Illustration zur bedarfsgerechten Dosierung von Reinigungsmitteln mit Symbolen für Wasser, Mikrofasertuch und Messbecher",
    },
  },
  {
    slug: "reinigungsdienstleister-auswaehlen",
    publishedOn: "2026-12-15",
    title: "Reinigungsdienstleister in Berlin auswählen: Worauf Unternehmen wirklich achten sollten",
    metaDescription:
      "Eine praktische Checkliste für Unternehmen, die einen gewerblichen Reinigungsdienstleister in Berlin auswählen – jenseits des reinen Stundenpreises.",
    excerpt:
      "Der günstigste Stundenpreis ist selten das wichtigste Auswahlkriterium. Diese Punkte verraten mehr über die tatsächliche Qualität eines Anbieters.",
    intro:
      "Bei der Auswahl eines gewerblichen Reinigungsdienstleisters konzentrieren sich viele Anfragen zunächst auf den Preis pro Stunde oder Quadratmeter. Erfahrungsgemäß sagt dieser Wert allein aber wenig darüber aus, wie zuverlässig und passgenau eine Zusammenarbeit tatsächlich verläuft.",
    sections: [
      {
        heading: "Fester Ansprechpartner statt wechselndem Personal",
        paragraphs: [
          "Ein Anbieter, der Ihnen eine konkrete Kontaktperson und ein festes Reinigungsteam für Ihr Objekt benennt, löst Probleme in der Regel schneller als ein Dienstleister mit häufig wechselndem Personal und zentralem Callcenter.",
        ],
      },
      {
        heading: "Nachvollziehbarkeit des Angebots",
        paragraphs: [
          "Ein seriöses Angebot listet Fläche, Leistungsumfang und Rhythmus konkret auf, statt mit einer unklaren Monatspauschale zu arbeiten. So lässt sich im Nachhinein leicht prüfen, ob die vereinbarte Leistung auch tatsächlich erbracht wird.",
        ],
      },
      {
        heading: "Erfahrung mit vergleichbaren Objekten",
        paragraphs: [
          "Eine Arztpraxis stellt andere Anforderungen als ein Autohaus-Showroom oder eine Kanzlei. Fragen Sie gezielt, ob der Anbieter bereits Erfahrung mit Objekten Ihrer Art hat, statt sich auf allgemeine Werbeaussagen zu verlassen.",
        ],
      },
      {
        heading: "Vertragslaufzeiten und Kündigungsfristen",
        paragraphs: [
          "Lange Mindestlaufzeiten ohne klare Kündigungsmöglichkeit sind ein Warnsignal. Ein Anbieter, der von der eigenen Leistung überzeugt ist, muss Kunden nicht über besonders lange Vertragsbindungen halten.",
        ],
      },
      {
        heading: "Versicherungsschutz als Mindeststandard",
        paragraphs: [
          "Eine gültige Betriebshaftpflichtversicherung sollte für jeden professionellen Reinigungsdienstleister selbstverständlich sein. Fragen Sie im Zweifel konkret danach, statt sie stillschweigend vorauszusetzen.",
        ],
      },
      {
        heading: "Der Stundenpreis als letztes, nicht erstes Kriterium",
        paragraphs: [
          "Erst wenn die oben genannten Punkte geklärt sind, lohnt sich ein Preisvergleich zwischen mehreren Angeboten – so vergleichen Sie tatsächlich gleichwertige Leistungen miteinander, statt allein nach dem niedrigsten Stundensatz zu entscheiden.",
        ],
      },
    ],
    relatedServiceSlugs: ["gebaeudereinigung-berlin", "bueroreinigung-berlin"],
    category: "Anbieterwahl",
    image: {
      src: "/images/wissen/reinigungsdienstleister-auswaehlen.webp",
      alt: "Illustration eines Handschlags zwischen Kunde und Reinigungsdienstleister nach Vertragsabschluss",
    },
  },
  {
    slug: "objektbesichtigung-vorbereiten",
    publishedOn: "2026-12-15",
    title: "Objektbesichtigung vor der Gebäudereinigung: So bereiten Sie sich vor",
    metaDescription:
      "Was Sie vor einer Objektbesichtigung für die Gebäudereinigung klären sollten, damit das anschließende Angebot wirklich passt.",
    excerpt:
      "Eine kurze Vorbereitung sorgt dafür, dass das Angebot nach der Besichtigung tatsächlich zu Ihrem Objekt passt.",
    intro:
      "Ein Preisrechner liefert eine erste Richtpreis-Schätzung, doch für ein verbindliches Angebot lohnt sich meist eine kurze Objektbesichtigung vor Ort. Mit etwas Vorbereitung wird dieser Termin für beide Seiten deutlich effizienter.",
    sections: [
      {
        heading: "Zugänglichkeit klären",
        paragraphs: [
          "Sind alle relevanten Bereiche am Besichtigungstermin zugänglich – inklusive Technikräumen, Lager oder Dachterrasse? Ein kurzer Hinweis vorab erspart einen zweiten Termin.",
        ],
      },
      {
        heading: "Besonderheiten benennen",
        paragraphs: [
          "Empfindliche Bodenbeläge, stark frequentierte Bereiche oder sensible Zonen wie Serverräume sollten Sie aktiv ansprechen – das fließt direkt in ein realistisches Angebot ein, statt später für Überraschungen zu sorgen.",
        ],
      },
      {
        heading: "Gewünschte Zeiten mitteilen",
        paragraphs: [
          "Wenn die Reinigung außerhalb der Kernarbeitszeit stattfinden soll, ist es hilfreich, das schon bei der Besichtigung zu erwähnen – das beeinflusst sowohl die Planung als auch mögliche Zugangsregelungen.",
        ],
      },
      {
        heading: "Bestehende Unterlagen bereithalten",
        paragraphs: [
          "Grundrisse oder eine grobe Flächenaufstellung beschleunigen die Besichtigung, sind aber kein Muss – vor Ort lässt sich die Fläche in der Regel auch gemeinsam einschätzen.",
        ],
      },
      {
        heading: "Fragen vorbereiten",
        paragraphs: [
          "Nutzen Sie den Termin auch, um eigene Fragen zu klären – etwa zu Ansprechpartnern, Vertretungsregelungen im Urlaubsfall oder dem Ablauf bei kurzfristigen Sonderwünschen.",
        ],
      },
    ],
    relatedServiceSlugs: ["gebaeudereinigung-berlin", "unterhaltsreinigung-berlin"],
    category: "Objektbesichtigung",
    image: {
      src: "/images/wissen/objektbesichtigung-vorbereiten.webp",
      alt: "Illustration einer Objektbesichtigung mit Grundriss-, Kamera- und Checklisten-Symbolen",
    },
  },
  {
    slug: "farbcodierung-reinigungstuecher",
    publishedOn: "2026-12-15",
    title: "Farbcodierung bei Reinigungstüchern: Was Rot, Gelb, Blau und Grün bedeuten",
    metaDescription:
      "Wie das vierfarbige Zuordnungssystem für Reinigungstücher Kreuzkontamination verhindert und warum Glanzwerk es einsetzt.",
    excerpt:
      "Ein einfaches Farbsystem verhindert, dass ein Tuch aus der Toilette versehentlich in der Küche landet.",
    intro:
      "In der professionellen Gebäudereinigung hat sich eine vierfarbige Zuordnung für Reinigungstücher und Mopps etabliert. Sie sorgt dafür, dass ein Tuch aus einem Hochrisikobereich nicht versehentlich in einem sensiblen Bereich wie einer Küche verwendet wird.",
    sections: [
      {
        heading: "Rot: Hochrisikobereiche",
        paragraphs: [
          "Toiletten und Sanitäranlagen gelten als Bereiche mit dem höchsten Kontaminationsrisiko. Tücher mit roter Kennzeichnung werden ausschließlich dort eingesetzt und nicht in andere Bereiche mitgenommen.",
        ],
      },
      {
        heading: "Gelb: Waschbereiche",
        paragraphs: [
          "Waschbecken, Armaturen und Spiegel benötigen einen eigenen Zuständigkeitsbereich, der getrennt von Toiletten und getrennt von Oberflächen mit Lebensmittelkontakt bleibt.",
        ],
      },
      {
        heading: "Blau: Allgemeine Bereiche",
        paragraphs: [
          "Böden, Türen und Oberflächen in Fluren und Büros machen den größten Teil der laufenden Reinigung aus. Die blaue Kennzeichnung deckt diese alltäglichen, weniger risikobehafteten Flächen ab.",
        ],
      },
      {
        heading: "Grün: Küchen- und Lebensmittelbereiche",
        paragraphs: [
          "Küchen, Kantinen und alle Bereiche mit Lebensmittelkontakt benötigen die strengste Trennung von den übrigen Kategorien. Ein grünes Tuch verlässt diesen Bereich nicht.",
        ],
      },
      {
        heading: "Warum sich das System in der Praxis bewährt",
        paragraphs: [
          "Der größte Vorteil liegt in der Eindeutigkeit: Die Zuordnung ist sofort erkennbar, unabhängig davon, wie lange eine Reinigungskraft schon im Team ist oder welche Sprache sie spricht. Das verkürzt die Einarbeitung neuer Mitarbeitender und reduziert das Risiko, dass ein Tuch versehentlich in einem falschen Bereich verwendet wird.",
          "Glanzwerk setzt dieses Farbsystem in der laufenden Reinigung ein – von der klassischen Unterhaltsreinigung über Praxen und Kanzleien bis zu Gastronomiebetrieben, in denen die Trennung zwischen Küche und übrigen Bereichen besonders wichtig ist.",
        ],
      },
    ],
    relatedServiceSlugs: ["gebaeudereinigung-berlin", "unterhaltsreinigung-berlin", "praxisreinigung-berlin"],
    category: "Hygienekonzept",
    image: {
      src: "/images/wissen/buerohygiene-massnahmen.webp",
      alt: "Illustration mit Desinfektionsmittel und Hygiene-Symbolen für Fenster, Türgriff und Mülleimer im Büro",
    },
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
