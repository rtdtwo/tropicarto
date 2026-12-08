import type { AgencyStorm } from "../types/storm";

const getStartTime = (storm: AgencyStorm): number => {
    return storm.track.reduce((earliest, point) => {
        const time = point.time ? Date.parse(point.time) : Infinity
        return Number.isFinite(time) ? Math.min(earliest, time) : earliest
    }, Infinity)
}

export const assignStormDesignations = (storms: AgencyStorm[]): AgencyStorm[] => {
    const counters = new Map<string, number>()

    const sorted = [...storms].sort((a, b) => getStartTime(a) - getStartTime(b))

    return sorted.map(storm => {
        if (storm.agency !== "IMD" || !storm.subBasin) { return storm }
        const key = `${storm.year}-${storm.subBasin}`
        const count = (counters.get(key) ?? 0) + 1
        counters.set(key, count)
        return { ...storm, designation: `${storm.subBasin}-${String(count).padStart(2, "0")}` }
    })
}

export const getStormDisplayName = (storm: AgencyStorm): string => {
    const name = storm.name?.trim();
    return name || storm.designation || storm.id
}