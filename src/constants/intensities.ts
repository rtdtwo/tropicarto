import type { Agency } from "./agencies";

export interface IntensityLevel {
    code: string;
    label: string;
    minWind: number;
    color: string;
}

export interface IntensityScale {
    averagingPeriod: number; // Minutes
    levels: readonly IntensityLevel[];
}

export const UNKNOWN_INTENSITY: IntensityLevel = {
    code: "UNKNOWN",
    label: "Unknown",
    minWind: 0,
    color: "#808080"
};

export const INTENSITY_SCALES: Partial<Record<Agency, IntensityScale>> = {
    IMD: {
        averagingPeriod: 3,
        levels: [
            {
                code: "L",
                label: "Low Pressure Area",
                minWind: 0,
                color: "#B0BEC5"
            },
            {
                code: "D",
                label: "Depression",
                minWind: 17,
                color: "#5BA8E0"
            },
            {
                code: "DD",
                label: "Deep Depression",
                minWind: 28,
                color: "#42C8BC"
            },
            {
                code: "CS",
                label: "Cyclonic Storm",
                minWind: 34,
                color: "#F4DF65"
            },
            {
                code: "SCS",
                label: "Severe Cyclonic Storm",
                minWind: 48,
                color: "#F5AE42"
            },
            {
                code: "VSCS",
                label: "Very Severe Cyclonic Storm",
                minWind: 64,
                color: "#F47942"
            },
            {
                code: "ESCS",
                label: "Extremely Severe Cyclonic Storm",
                minWind: 90,
                color: "#E94555"
            },
            {
                code: "SUCS",
                label: "Super Cyclonic Storm",
                minWind: 120,
                color: "#BB55D9"
            }
        ]
    },

    JMA: {
        averagingPeriod: 10,
        levels: [
            {
                code: "TD",
                label: "Tropical Depression",
                minWind: 0,
                color: "#5BA8E0"
            },
            {
                code: "TS",
                label: "Tropical Storm",
                minWind: 34,
                color: "#F4DF65"
            },
            {
                code: "STS",
                label: "Severe Tropical Storm",
                minWind: 48,
                color: "#F5AE42"
            },
            {
                code: "TY",
                label: "Typhoon",
                minWind: 64,
                color: "#E94555"
            }
        ]
    },

    NHC: {
        averagingPeriod: 1,
        levels: [
            {
                code: "TD",
                label: "Tropical Depression",
                minWind: 0,
                color: "#5BA8E0"
            },
            {
                code: "TS",
                label: "Tropical Storm",
                minWind: 34,
                color: "#42C8BC"
            },
            {
                code: "CAT1",
                label: "Category 1 Hurricane",
                minWind: 64,
                color: "#F4DF65"
            },
            {
                code: "CAT2",
                label: "Category 2 Hurricane",
                minWind: 83,
                color: "#F5AE42"
            },
            {
                code: "CAT3",
                label: "Category 3 Hurricane",
                minWind: 96,
                color: "#F47942"
            },
            {
                code: "CAT4",
                label: "Category 4 Hurricane",
                minWind: 113,
                color: "#E94555"
            },
            {
                code: "CAT5",
                label: "Category 5 Hurricane",
                minWind: 137,
                color: "#BB55D9"
            }
        ]
    }
};