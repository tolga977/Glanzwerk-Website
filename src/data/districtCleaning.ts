import { siteConfig } from "@/data/site";

export interface DistrictCleaningContent {
  paragraphs: string[];
  faq: { question: string; answer: string }[];
}

export const districtCleaningContent: Record<string, DistrictCleaningContent> = {
  "charlottenburg-wilmersdorf": {
    paragraphs: [
      "Charlottenburg-Wilmersdorf ist geprägt von Bürohäusern, Kanzleien, Arztpraxen, Einzelhandel, Hotellerie, Gastronomie und Wohn- und Geschäftshäusern. Rund um Kurfürstendamm, Kantstraße, Bismarckstraße, Messe Berlin, City West und Wilmersdorfer Straße treffen repräsentative Kundenbereiche auf intensiv genutzte Arbeits- und Gemeinschaftsflächen.",
      "Ein passender Reinigungsplan berücksichtigt deshalb nicht nur die Fläche, sondern auch Besucheraufkommen, Geschäftszeiten, Materialien und den gewünschten Eindruck auf Kunden oder Patienten.",
      "Wer für Unterhalts-, Treppenhaus- und Fensterreinigung sonst drei unterschiedliche Firmen koordinieren müsste, spart sich mit einem gebündelten Vertrag den Abstimmungsaufwand: Ein Ansprechpartner ist für alle drei Teilleistungen im selben Gebäude zuständig.",
    ],
    faq: [
      { question: "Reinigt Glanzwerk auch Schaufenster und Glasflächen am Kurfürstendamm?", answer: "Ja, Schaufenster- und Eingangsglas lassen sich als fester Bestandteil des Gebäudereinigungsvertrags einplanen, statt sie separat zu beauftragen." },
      { question: "Wird bei Kanzleien und Praxen auf Sprechzeiten Rücksicht genommen?", answer: "Ja, Zutritt und Reinigungszeiten werden so abgestimmt, dass laufende Mandanten- oder Patiententermine nicht gestört werden." },
      { question: "Was ist der Unterschied zur eigenständigen Treppenhausreinigung im Bezirk?", answer: "Die Gebäudereinigung bündelt mehrere Gewerke – etwa Büro, Empfang und Glas – unter einem Vertrag. Soll ausschließlich das Treppenhaus gereinigt werden, ist die eigenständige Treppenhausreinigung in Charlottenburg-Wilmersdorf die passendere Leistung.\", relatedLink: { label: \"Zur Treppenhausreinigung in Charlottenburg-Wilmersdorf\", href: \"/leistungen/treppenhausreinigung-berlin/charlottenburg-wilmersdorf\" }, }, { question: \"Arbeitet Glanzwerk in Charlottenburg und Wilmersdorf?\", answer: \"Anfragen aus allen sieben Ortsteilen des Bezirks werden geprüft." },
      { question: "Werden hochwertige Böden und Möbel materialgerecht gereinigt?", answer: "Reinigungsmittel und Verfahren werden passend zu Material und Verschmutzung ausgewählt." },
      { question: "Werden Autohäuser mit Showroom an der Kantstraße im Leistungsbündel mitgereinigt?", answer: "Autohäuser mit Showroom entlang der Kantstraße haben einen eigenen Reinigungsbedarf rund um Glasflächen und Kundenbereiche – dafür ist die eigenständige Autohausreinigung meist die passendere Wahl als das allgemeine Gebäudereinigungs-Bündel." },
      { question: "Ist eine Besichtigung notwendig?", answer: "Nicht immer. Bei größeren oder schwer einzuschätzenden Objekten kann sie sinnvoll sein." },
      { question: "Wie kann ich ein Angebot anfordern?", answer: `Unter ${siteConfig.phone} oder per E-Mail an ${siteConfig.email}.` },
    ],
  },
  "friedrichshain-kreuzberg": {
    paragraphs: [
      "Friedrichshain-Kreuzberg ist geprägt von Bürostandorten, Agenturen, Start-ups, Praxen, Gastronomie, Einzelhandel, Kulturstätten und Wohn- und Geschäftshäusern. Rund um die Warschauer Straße, den Ostbahnhof, die Frankfurter Allee, den Moritzplatz, das Kottbusser Tor und den Mehringdamm unterscheiden sich Nutzung und Besucheraufkommen deutlich.",
      "Deshalb stimmen wir jede Gebäudereinigung auf das konkrete Objekt ab. Entscheidend sind nicht nur Fläche und Raumzahl, sondern auch Öffnungszeiten, Publikumsverkehr, Bodenbeläge, Sanitärbereiche und Zugänglichkeit.",
      "Viele Gewerbeflächen im Bezirk liegen in umgenutzten Altbauten oder ehemaligen Fabriketagen mit unregelmäßigen Grundrissen – kleinteilige Zimmer statt offener Bürolandschaften, historische Treppenhäuser als Hauptzugang und Sprossenfenster statt großflächiger moderner Verglasung. Ein Reinigungskonzept, das für ein neu gebautes Bürohaus konzipiert wurde, passt selten unverändert auf solche Objekte.",
      "Statt für Unterhalts-, Treppenhaus- und Fensterreinigung mit drei unterschiedlichen Firmen zu verhandeln, deckt ein einziger Vertrag alle drei Teilleistungen ab – mit einem Ansprechpartner, der bei Rückfragen den gesamten Leistungsumfang des Objekts kennt.",
    ],
    faq: [
      { question: "Welche Objekte reinigt Glanzwerk im Bezirk?", answer: "Unter anderem Büros, Praxen, Gastronomiebetriebe, Kanzleien, Treppenhäuser und weitere Gewerbeobjekte." },
      { question: "Werden sowohl Friedrichshain als auch Kreuzberg betreut?", answer: "Anfragen aus beiden Ortsteilen werden geprüft." },
      { question: "Sind Reinigungen außerhalb der Öffnungszeiten möglich?", answer: "Je nach Objekt und Einsatzplanung können passende Zeitfenster vereinbart werden." },
      { question: "Welche Leistungen können kombiniert werden?", answer: "Beispielsweise Unterhaltsreinigung, Büroreinigung, Glasreinigung, Grundreinigung und Treppenhausreinigung." },
      { question: "Reinigt Glanzwerk auch Gastronomiebetriebe?", answer: "Ja. Der genaue Umfang wird passend zu Betriebsart, Öffnungszeiten und Bereichen abgestimmt." },
      { question: "Wirkt sich die unterschiedliche Nutzung rund um Warschauer Straße oder Kottbusser Tor auf die Reinigung aus?", answer: "Ja, Friedrichshain-Kreuzberg ist geprägt von Bürostandorten, Agenturen, Praxen, Gastronomie und Kulturstätten – rund um Warschauer Straße, Ostbahnhof, Frankfurter Allee, Moritzplatz, Kottbusser Tor und Mehringdamm unterscheiden sich Nutzung und Besucheraufkommen deutlich, worauf wir Umfang und Rhythmus abstimmen." },
      { question: "Ist eine Besichtigung erforderlich?", answer: "Nicht immer. Bei größeren oder schwer einzuschätzenden Objekten kann sie sinnvoll sein." },
      { question: "Wie kann ich ein Angebot anfordern?", answer: `Unter ${siteConfig.phone} oder per E-Mail an ${siteConfig.email}.` },
    ],
  },
  "mitte": {
    paragraphs: [
      "Berlin-Mitte vereint Bürostandorte, medizinische Einrichtungen, Kanzleien, Hotels, Gastronomie, Einzelhandel und öffentliche Einrichtungen auf engem Raum. Rund um Alexanderplatz, Friedrichstraße, Potsdamer Platz, Moabit, Tiergarten und den Hauptbahnhof unterscheiden sich Gebäudenutzung und Besucheraufkommen teilweise deutlich.",
      "Ein Büro mit regelmäßigem Kundenverkehr benötigt einen anderen Reinigungsplan als eine Praxis, ein Treppenhaus oder ein gastronomischer Betrieb. Deshalb legen wir vor Beginn fest, welche Flächen gereinigt werden, wie häufig die Einsätze stattfinden und welche Zeitfenster zum Arbeitsalltag passen.",
      "Die Bausubstanz in Mitte reicht von sanierten Gründerzeitbauten mit Stuckdecken und historischen Treppenhäusern bis zu modernen Bürohochhäusern mit Glasfassaden und Aufzugsanlagen. Ein einheitliches Reinigungsverfahren für den gesamten Bezirk würde weder der empfindlichen Altbausubstanz noch den großflächigen Verglasungen moderner Neubauten gerecht – wir wählen Mittel und Vorgehen deshalb nach dem tatsächlich vorhandenen Material.",
      "Ein gebündelter Vertrag erspart die Abstimmung mit mehreren Ansprechpartnern für unterschiedliche Teilleistungen: Unterhalts-, Treppenhaus- und Fensterreinigung laufen über dieselbe Kontaktperson, statt drei getrennte Dienstleister für ein einziges Gebäude zu koordinieren.",
    ],
    faq: [
      { question: "Welche Unternehmen betreut Glanzwerk in Berlin-Mitte?", answer: "Unser Angebot richtet sich unter anderem an Büros, Praxen, Kanzleien, Hausverwaltungen, Autohäuser, Gastronomiebetriebe und weitere gewerbliche Auftraggeber." },
      { question: "Wird bei Gebäuden mit Denkmalschutz in Mitte anders vorgegangen?", answer: "Ja, bei historischer Bausubstanz und Denkmalschutzauflagen prüfen wir vorab, ob für bestimmte Oberflächen besondere Reinigungsvorschriften gelten, die bestimmte Mittel oder Verfahren ausschließen." },
      { question: "Sind Reinigungen außerhalb der Geschäftszeiten möglich?", answer: "Je nach Objekt und Einsatzplanung können Einsätze vor Arbeitsbeginn, nach Geschäftsschluss oder in anderen fest vereinbarten Zeitfenstern stattfinden." },
      { question: "Arbeitet Glanzwerk in allen Ortsteilen von Mitte?", answer: "Anfragen aus Mitte, Moabit, Hansaviertel, Tiergarten, Wedding und Gesundbrunnen werden geprüft." },
      { question: "Wird bei Naturstein-Eingangsbereichen wie an der Friedrichstraße anders gereinigt als bei Fliesenböden?", answer: "Ja, Naturstein-Eingangsbereiche, wie sie bei repräsentativen Bürogebäuden entlang der Friedrichstraße oder am Gendarmenmarkt vorkommen, benötigen andere Pflegemittel als die robusteren Fliesen- oder PVC-Böden in reinen Verwaltungsflächen." },
      { question: "Muss das Objekt vorab besichtigt werden?", answer: "Nicht immer. Bei größeren oder komplexen Objekten kann eine Besichtigung sinnvoll sein." },
      { question: "Gibt es einen festen Ansprechpartner?", answer: "Ja. Für die laufende Abstimmung erhalten Sie eine feste Kontaktperson." },
      { question: "Wie kann ich ein Angebot anfordern?", answer: `Telefonisch unter ${siteConfig.phone}, über das Kontaktformular oder per E-Mail an ${siteConfig.email}.` },
    ],
  },
  "neukoelln": {
    paragraphs: [
      "Neukölln gehört zu den vielfältigsten Wirtschaftsstandorten Berlins. Neben klassischen Büroflächen finden sich Arztpraxen, Dienstleistungsunternehmen, Hotels, Einzelhandel, Produktionsbetriebe und moderne Gewerbestandorte. Rund um Hermannplatz, Sonnenallee, Karl-Marx-Straße, die Neukölln Arcaden, Britz und das Gewerbegebiet Grenzallee entstehen unterschiedlichste Anforderungen an Sauberkeit und Pflege.",
      "Ein individuell abgestimmter Reinigungsplan berücksichtigt deshalb Flächengröße, Besucheraufkommen, Nutzung, Materialien und betriebliche Abläufe.",
      "Für ein Objekt mit mehreren Teilleistungen bringt ein gebündelter Vertrag vor allem organisatorische Vorteile gegenüber getrennten Einzelaufträgen: Unterhalts-, Treppenhaus- und Fensterreinigung laufen über denselben festen Ansprechpartner, statt mit drei unterschiedlichen Firmen koordiniert zu werden.",
    ],
    faq: [
      { question: "Werden auch Gewerbeflächen in Rudow bedient?", answer: "Ja, Rudow gehört zu unserem Einsatzgebiet in Neukölln, ebenso wie die dichter bebauten Lagen im Kern des Bezirks." },
      { question: "Lohnt sich eine gebündelte Gebäudereinigung auch für kleinere Büros im Kern?", answer: "Bei kleineren, einzelnen Einheiten reicht häufig eine schlankere Einzelleistung wie die Unterhaltsreinigung. Die gebündelte Gebäudereinigung zahlt sich vor allem bei größeren, zusammenhängenden Objekten wie in Rudow aus.\", relatedLink: { label: \"Zur Unterhaltsreinigung in Berlin\", href: \"/leistungen/unterhaltsreinigung-berlin\" }, }, { question: \"Reinigt Glanzwerk auch kleinere Fitnessstudios?\", answer: \"Ja, wir reinigen Studios unterschiedlicher Größe und richten den Rhythmus nach der jeweiligen Frequentierung aus." },
      { question: "Können Reinigungen außerhalb der Geschäftszeiten erfolgen?", answer: "Je nach Objekt und Einsatzplanung können passende Zeitfenster vereinbart werden." },
      { question: "Werden empfindliche Oberflächen materialgerecht gereinigt?", answer: "Reinigungsmittel und Verfahren werden passend zu Material und Verschmutzung ausgewählt." },
      { question: "Wird an Markttagen rund um Hermannplatz mehr gereinigt?", answer: "Ja, Wochenmärkte und temporäre Verkaufsstände rund um Hermannplatz und Karl-Marx-Straße tragen zeitweise mehr Straßenschmutz in angrenzende Gewerbeeingänge ein als an marktfreien Tagen – das lässt sich bei der Taktung des Eingangsbereichs berücksichtigen." },
      { question: "Ist eine Besichtigung notwendig?", answer: "Nicht immer. Bei größeren oder komplexen Objekten kann sie sinnvoll sein." },
      { question: "Wie kann ich ein Angebot anfordern?", answer: `Unter ${siteConfig.phone} oder per E-Mail an ${siteConfig.email}.` },
    ],
  },
  "pankow": {
    paragraphs: [
      "Der Bezirk Pankow reicht von dicht bebauten Geschäfts- und Wohnquartieren bis zu Gewerbegebieten und ruhigeren äußeren Ortsteilen. Büroflächen rund um Prenzlauer Berg oder Weißensee stellen teilweise andere Anforderungen als medizinische Einrichtungen, Treppenhäuser oder Gewerbeobjekte in Buch, Karow oder Französisch Buchholz.",
      "Deshalb planen wir die Reinigung anhand der tatsächlichen Nutzung. Vor Beginn werden Räume, Flächen, Intervalle, Zugangsregeln und geeignete Reinigungszeiten festgelegt.",
      "Mit dem anhaltenden Bevölkerungswachstum in Pankow ist auch die Zahl gewerblich genutzter Gebäude gestiegen – von neu bezogenen Büroetagen in Prenzlauer Berg bis zu Gewerbeflächen in den wachsenden äußeren Ortsteilen. Für ein einzelnes Gebäude mit mehreren Teilleistungen bringt ein gebündelter Vertrag vor allem organisatorische Vorteile: Statt Unterhalts-, Treppenhaus- und Fensterreinigung bei drei unterschiedlichen Anbietern zu koordinieren, läuft die gesamte Kommunikation über einen festen Ansprechpartner.",
      "In vielen älteren Gebäuden des Bezirks liegen Gewerbeflächen im Erdgeschoss unter Wohnungen in den oberen Etagen. Das gemeinsame Treppenhaus gehört dann meist nicht zur Gebäudereinigung der gewerblichen Einheit, sondern wird separat über die Treppenhausreinigung des gesamten Hauses abgerechnet – diese Abgrenzung klären wir vor Vertragsbeginn.",
    ],
    faq: [
      { question: "Welche Leistungen bietet Glanzwerk in Pankow an?", answer: "Unter anderem Gebäude-, Büro-, Praxis-, Kanzlei-, Unterhalts-, Treppenhaus-, Glas-, Fenster- und Grundreinigung." },
      { question: "Arbeitet Glanzwerk auch in Prenzlauer Berg und Weißensee?", answer: "Anfragen aus allen Ortsteilen des Bezirks Pankow werden geprüft." },
      { question: "Werden Treppenhäuser regelmäßig gereinigt?", answer: "Ja, als Teil des gebündelten Gebäudereinigungsvertrags. Soll ausschließlich das Treppenhaus vergeben werden, etwa bei geteilter Wohn- und Gewerbenutzung, ist die eigenständige Treppenhausreinigung in Pankow die passendere Leistung.\", relatedLink: { label: \"Zur Treppenhausreinigung in Pankow\", href: \"/leistungen/treppenhausreinigung-berlin/pankow\" }, }, { question: \"Sind Reinigungen außerhalb der Geschäftszeiten möglich?\", answer: \"Je nach Objekt und Einsatzplanung können passende Zeitfenster vereinbart werden." },
      { question: "Wie häufig sollte ein Büro gereinigt werden?", answer: "Das hängt von Mitarbeiterzahl, Besucheraufkommen, Raumart und Nutzung ab." },
      { question: "Wird bei Büroflächen mit Kundenverkehr in Prenzlauer Berg besonders auf den Eingangsbereich geachtet?", answer: "Ja, bei Büroflächen mit Kundenverkehr in Prenzlauer Berg legen wir besonderen Wert auf den Eingangsbereich, da dieser für Besucher den ersten Eindruck des gesamten Objekts prägt." },
      { question: "Gibt es einen festen Ansprechpartner?", answer: "Ja. Für die laufende Abstimmung erhalten Sie eine feste Kontaktperson." },
      { question: "Wie kann ich ein Angebot anfordern?", answer: `Telefonisch unter ${siteConfig.phone} oder per E-Mail an ${siteConfig.email}.` },
    ],
  },
  "tempelhof-schoeneberg": {
    paragraphs: [
      "Tempelhof-Schöneberg verbindet etablierte Geschäftsstraßen, Bürostandorte, medizinische Einrichtungen, Hotels, öffentliche Einrichtungen und Gewerbegebiete. Rund um den Tempelhofer Damm, den Bayerischen Platz, den Nollendorfplatz, den Südkreuz-Bereich sowie das Schöneberger Ufer treffen stark frequentierte Arbeitsplätze auf repräsentative Kundenbereiche.",
      "Ein passender Reinigungsplan berücksichtigt deshalb Flächengröße, Besucheraufkommen, Geschäftszeiten, Bodenbeläge und individuelle Anforderungen des jeweiligen Unternehmens.",
      "Der Tempelhofer Bezirksteil ist geprägt von größeren, oft neueren Gewerbebauten mit mehreren Mietern unter einem Dach, während in Schöneberg kompaktere Büros in Wohn-Geschäftshäusern überwiegen. Ein Reinigungskonzept für ein großes Mehrmieter-Gebäude unterscheidet sich entsprechend deutlich von dem für ein einzelnes Büro in einem Altbau.",
    ],
    faq: [
      { question: "Werden auch größere Gewerbegebäude mit mehreren Mietern in Tempelhof betreut?", answer: "Ja, wir reinigen sowohl einzelne Büroeinheiten als auch ganze Gebäude mit mehreren Mietparteien unter einem gebündelten Vertrag." },
      { question: "Was ist der Unterschied zur eigenständigen Treppenhausreinigung im Bezirk?", answer: "Die Gebäudereinigung bündelt Büro-, Gemeinschafts- und Treppenhausflächen für die Hausverwaltung. Soll ausschließlich das Treppenhaus vergeben werden, ist die eigenständige Treppenhausreinigung in Tempelhof-Schöneberg die passendere Leistung.\", relatedLink: { label: \"Zur Treppenhausreinigung in Tempelhof-Schöneberg\", href: \"/leistungen/treppenhausreinigung-berlin/tempelhof-schoeneberg\" }, }, { question: \"Gibt es Unterschiede zwischen dem Schöneberger und dem Tempelhofer Bezirksteil?\", answer: \"Ja. In Schöneberg überwiegen kompakte Büros in Wohn-Geschäftshäusern, im Tempelhofer Teil eher größere Gewerbebauten mit mehreren Mietern – der Leistungsumfang wird entsprechend zugeschnitten." },
      { question: "Können Reinigungen außerhalb der Geschäftszeiten stattfinden?", answer: "Je nach Objekt und Einsatzplanung können passende Zeitfenster vereinbart werden." },
      { question: "Werden hochwertige Böden und Möbel materialgerecht gereinigt?", answer: "Reinigungsmittel und Verfahren werden passend zu Material und Verschmutzung ausgewählt." },
      { question: "Bringt das Rathaus Schöneberg zusätzlichen Publikumsverkehr für umliegende Gewerbeflächen?", answer: "Ja, das Rathaus Schöneberg und angrenzende öffentliche Einrichtungen ziehen zusätzlichen Publikumsverkehr in die umliegenden Gewerbeflächen, was sich auf den Reinigungsbedarf der dortigen Eingangsbereiche auswirken kann." },
      { question: "Ist eine Besichtigung notwendig?", answer: "Nicht immer. Bei größeren oder komplexen Objekten kann sie sinnvoll sein." },
      { question: "Wie kann ich ein Angebot anfordern?", answer: `Unter ${siteConfig.phone} oder per E-Mail an ${siteConfig.email}.` },
    ],
  },
};
