import type { Lang } from ".";

/**
 * Hand corrections on top of DeepSeek's translations, by dictionary key ("section.key"). They win over the model
 * and need no re-translation: add a line, deploy. Keep {placeholders} as in English.
 */
export const OVERRIDES: Partial<Record<Lang, Record<string, string>>> = {
  nl: {
    // 18 Dec 2026: energy label on every listing (David #571, RD 390/2021).
    "property.energy": "Energielabel {c} / {e}",
    "property.energyExempt": "Energiecertificaat: vrijgesteld",
    // 16 Dec 2026: townhouses are shown too (David #532 / #545, Cala de Bou Townhouse).
    "card.titleBedsTownhouse": "Rijtjeshuis met {beds} slaapkamers in {area}",
    "card.titleTownhouse": "Rijtjeshuis in {area}",
    // 17 Nov 2026: apartments are shown too, always named as apartments.
    "card.titleBedsApartment": "Appartement met {beds} slaapkamers in {area}",
    "card.titleApartment": "Appartement in {area}",
    // 24 Nov 2026: plots are shown too (David #399).
    "card.titlePlot": "Perceel in {area}",
    "card.titlePlotLicence": "Perceel met bouwvergunning in {area}",
    "property.checkedLeadApartment": "Ons verkoopteam heeft deze gecontroleerd voordat dit appartement te koop werd aangeboden.",
    // 1 Nov 2026: the model split the emphasis in two ("*van binnen* *bekend*"); one accent, as in the other languages.
    "home.title": "Villa's te koop in Ibiza, van binnen *bekend*.",
  },
  es: {
    // 18 Dec 2026: energy label on every listing (David #571, RD 390/2021).
    "property.energy": "Calificación energética {c} / {e}",
    "property.energyExempt": "Certificado energético: exento",
    // 16 Dec 2026: townhouses are shown too (David #532 / #545, Cala de Bou Townhouse).
    "card.titleBedsTownhouse": "Casa adosada de {beds} dormitorios en {area}",
    "card.titleTownhouse": "Casa adosada en {area}",
    "card.titleBedsApartment": "Apartamento de {beds} dormitorios en {area}",
    "card.titleApartment": "Apartamento en {area}",
    "card.titlePlot": "Parcela en {area}",
    "card.titlePlotLicence": "Parcela con licencia de obra en {area}",
    "property.checkedLeadApartment": "Nuestro equipo comercial revisó estos puntos antes de que este apartamento saliera a la venta.",
    // 1 Nov 2026: one verb on both brief buttons.
    "brief.send": "Envíe su brief",
  },
  it: {
    // 18 Dec 2026: energy label on every listing (David #571, RD 390/2021).
    "property.energy": "Classe energetica {c} / {e}",
    "property.energyExempt": "Certificato energetico: esente",
    // 16 Dec 2026: townhouses are shown too (David #532 / #545, Cala de Bou Townhouse).
    "card.titleBedsTownhouse": "Casa a schiera con {beds} camere da letto a {area}",
    "card.titleTownhouse": "Casa a schiera a {area}",
    "card.titleBedsApartment": "Appartamento con {beds} camere da letto a {area}",
    "card.titleApartment": "Appartamento a {area}",
    "card.titlePlot": "Terreno a {area}",
    "card.titlePlotLicence": "Terreno con licenza edilizia a {area}",
    "property.checkedLeadApartment": "Il nostro team commerciale ha esaminato questi aspetti prima che questo appartamento fosse messo in vendita.",
    // 1 Nov 2026 (design critique): the model wrote "Invi"; one wording on both brief buttons.
    "nav.sendBrief": "Invii la Sua richiesta",
    "brief.send": "Invii la Sua richiesta",
    // 30 Oct 2026: the model wrote the plural "Vendete la vostra villa"; the site uses Lei throughout.
    "sell.title": "Venda la Sua villa con il team che la conosce già",
  },
};
