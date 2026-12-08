export const BASINS = {
    NIO: "North Indian Ocean",
    ATL: "North Atlantic",
    EPAC: "Eastern North Pacific",
    CPAC: "Central North Pacific",
    WPAC: "Western North Pacific",
    SIO: "South Indian Ocean",
    SPAC: "South Pacific"
} as const;

export type Basin = keyof typeof BASINS;