import { describe, expect, it } from "vitest";
import { buildContactPayload, resolveObjectLabel } from "@/components/calculator/PriceCalculator";
import type { CalculatorFormValues, PriceEstimate } from "@/lib/pricing/types";

/**
 * Prüft ausschließlich die neu hinzugekommene Übertragung der bereits im
 * Preisrechner vorhandenen Daten an `/api/contact` — nicht die Preislogik
 * selbst (`calculateGeneralPrice`/`calculateStaircasePrice` sind
 * unverändert und bleiben ungetestet hier, dafür existieren ihre eigenen
 * Berechnungen unangetastet in `src/lib/pricing/`).
 *
 * Reine Funktionsprüfung ohne Rendering: das Projekt hat weder jsdom noch
 * React Testing Library installiert, `resolveObjectLabel`/
 * `buildContactPayload` sind deshalb bewusst als eigenständige, exportierte
 * Funktionen statt Komponenten-Closures gebaut.
 */

const baseValues: CalculatorFormValues = {
  objectType: "",
  customObjectDescription: "",
  areaSqm: "",
  floorType: "",
  kitchens: "0",
  toilets: "1",
  visitsPerWeek: "1",
  units: "",
  floors: "",
  hasBasement: false,
  hasElevator: false,
  staircaseCount: "1",
};

const contact = {
  name: "Max Mustermann",
  email: "max@example.com",
  phone: "030 1234567",
  privacyAccepted: true,
};

const generalEstimate: PriceEstimate = {
  monthlyPriceNet: 1225,
  pricePerVisitNet: 94.2,
  visitsPerWeek: 3,
};

describe("resolveObjectLabel", () => {
  it("liefert die Objektart-Bezeichnung für eine bekannte Objektart", () => {
    expect(resolveObjectLabel({ ...baseValues, objectType: "buero" })).toBe("Büro");
  });

  it("liefert die Freitextbeschreibung bei 'sonstige'", () => {
    const label = resolveObjectLabel({
      ...baseValues,
      objectType: "sonstige",
      customObjectDescription: "Lagerhalle mit Bürobereich",
    });
    expect(label).toBe("Lagerhalle mit Bürobereich");
  });

  it("liefert einen leeren String ohne gewählte Objektart", () => {
    expect(resolveObjectLabel(baseValues)).toBe("");
  });
});

describe("buildContactPayload", () => {
  it("überführt Kontaktdaten unverändert in requestValues", () => {
    const { requestValues } = buildContactPayload(
      { ...baseValues, objectType: "buero" },
      contact,
      false,
      generalEstimate,
    );
    expect(requestValues.name).toBe("Max Mustermann");
    expect(requestValues.email).toBe("max@example.com");
    expect(requestValues.phone).toBe("030 1234567");
    expect(requestValues.privacy).toBe(true);
  });

  it("setzt service auf die aufgelöste Objektart, nicht auf einen Leistungs-Slug", () => {
    const { requestValues } = buildContactPayload(
      { ...baseValues, objectType: "arztpraxis" },
      contact,
      false,
      generalEstimate,
    );
    expect(requestValues.service).toBe("Arztpraxis");
  });

  it("überträgt Fläche, Bodenart, Küchen und Toiletten für allgemeine Objekte", () => {
    const { details } = buildContactPayload(
      { ...baseValues, objectType: "buero", areaSqm: "300", floorType: "hartboden", kitchens: "1", toilets: "3" },
      contact,
      false,
      generalEstimate,
    );
    expect(details["Fläche"]).toBe("300 m²");
    expect(details["Bodenart"]).toBe("Hartboden");
    expect(details["Küchen"]).toBe("1");
    expect(details["Toiletten"]).toBe("3");
  });

  it("überträgt Wohneinheiten, Etagen und Treppenhäuser für Treppenhausreinigung", () => {
    const staircaseEstimate: PriceEstimate = {
      monthlyPriceNet: 0,
      pricePerVisitNet: 0,
      visitsPerWeek: 1,
    };
    const { details } = buildContactPayload(
      {
        ...baseValues,
        objectType: "treppenhaus",
        units: "12",
        floors: "5",
        staircaseCount: "2",
        hasBasement: true,
        hasElevator: false,
      },
      contact,
      true,
      staircaseEstimate,
    );
    expect(details["Wohneinheiten"]).toBe("12");
    expect(details["Etagen"]).toBe("5");
    expect(details["Treppenhäuser"]).toBe("2");
    expect(details["Keller vorhanden"]).toBe("ja");
    expect(details["Fahrstuhl vorhanden"]).toBe("nein");
    // Allgemeine Felder dürfen bei Treppenhausreinigung nicht auftauchen.
    expect(details["Fläche"]).toBeUndefined();
  });

  it("überträgt den berechneten Monatspreis, ohne ihn neu zu berechnen", () => {
    const { details } = buildContactPayload(
      { ...baseValues, objectType: "buero" },
      contact,
      false,
      generalEstimate,
    );
    expect(details["Geschätzter Monatspreis (netto)"]).toBe("1.225 €");
  });

  it("meldet 'unter Mindestauftragswert' statt einer erfundenen Zahl", () => {
    const belowMinimum: PriceEstimate = {
      monthlyPriceNet: 320,
      pricePerVisitNet: 74,
      visitsPerWeek: 1,
      belowMinimumOrder: true,
    };
    const { details } = buildContactPayload(
      { ...baseValues, objectType: "buero" },
      contact,
      false,
      belowMinimum,
    );
    expect(details["Geschätzter Monatspreis (netto)"]).toBe("unter Mindestauftragswert");
  });
});
