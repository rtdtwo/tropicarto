export const AGENCIES = {
    IMD: "India Meteorological Department",
    JTWC: "Joint Typhoon Warning Center",
    NHC: "National Hurricane Center",
    CPHC: "Central Pacific Hurricane Center",
    JMA: "Japan Meteorological Agency",
    BOM: "Bureau of Meteorology",
    MFR: "Météo-France La Réunion",
    FMS: "Fiji Meteorological Service",
    METSERVICE: "MetService New Zealand"
} as const;

export type Agency = keyof typeof AGENCIES;