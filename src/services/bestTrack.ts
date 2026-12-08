import type { Basin } from "../constants/basins";
import { BASIN_SOURCES } from "../constants/sources";

import type { Storm, AgencyStorm } from "../types/storm";
import { isSameStorm } from "../util/stormMatching";
import { assignStormDesignations } from "../util/stormDesignation";

export async function getStorms(basin: Basin, year: number, signal?: AbortSignal): Promise<AgencyStorm[]> {
    // Find agencies with data for the requested year.
    const sources = (BASIN_SOURCES[basin] ?? [])
        .filter(source =>
            year >= source.startYear &&
            year <= source.endYear
        )
        .sort((a, b) => a.priority - b.priority);

    // Fetch all available datasets in parallel.
    const datasets = await Promise.all(
        sources.map(async source => {

            const url =
                `${import.meta.env.BASE_URL}data/` +
                `${source.directory}/${year}.json`;

            const response = await fetch(url, { signal });

            if (!response.ok) {
                throw new Error(
                    `Failed to load ${source.agency} ` +
                    `data for ${basin}, ${year}`
                );
            }

            const storms: Storm[] = await response.json();

            return assignStormDesignations(
                storms.map(storm => ({
                    ...storm,
                    agency: source.agency
                }))
            );
        })
    );

    const result: AgencyStorm[] = [];

    // Datasets are processed in priority order.
    for (const dataset of datasets) {
        for (const storm of dataset) {

            const duplicate = result.some(existing =>
                existing.agency !== storm.agency &&
                isSameStorm(existing, storm)
            );

            if (!duplicate) {
                result.push(storm);
            }
        }
    }

    return result;
}