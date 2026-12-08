import type { Basin } from "./basins";
import type { Agency } from "./agencies";

export interface AgencySource {
    agency: Agency;
    priority: number;
    startYear: number;
    endYear: number;
    directory: string;
}

export const BASIN_SOURCES: Partial<Record<Basin, AgencySource[]>> = {
    NIO: [
        {
            agency: "IMD",
            priority: 1,
            startYear: 1982,
            endYear: 2026,
            directory: "imd"
        }
    ]
};