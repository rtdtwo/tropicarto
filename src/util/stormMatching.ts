import type { Storm } from "../types/storm"

const MAX_DISTANCE_KM = 150
const MIN_MATCHING_POINTS = 2
const MIN_MATCH_RATIO = 0.75

function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371
    const rad = Math.PI / 180

    const dLat = (lat2 - lat1) * rad
    const dLon = (lon2 - lon1) * rad

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1 * rad) *
        Math.cos(lat2 * rad) *
        Math.sin(dLon / 2) ** 2

    return 2 * R * Math.asin(
        Math.sqrt(Math.min(1, a))
    )
}

export function isSameStorm(stormA: Storm, stormB: Storm): boolean {

    const pointsA = new Map(
        stormA.track
            .filter(point => point.time !== null)
            .map(point => [
                Date.parse(point.time!),
                point
            ] as const)
            .filter(([time]) => Number.isFinite(time))
    )

    let overlapping = 0
    let matching = 0

    const visited = new Set<number>()

    for (const pointB of stormB.track) {
        if (!pointB.time) continue

        const time = Date.parse(pointB.time)

        if (!Number.isFinite(time) || visited.has(time)) {
            continue
        }

        visited.add(time)

        const pointA = pointsA.get(time)

        if (!pointA) continue

        overlapping++

        const distance = haversineDistance(
            pointA.lat,
            pointA.lon,
            pointB.lat,
            pointB.lon
        )

        if (distance <= MAX_DISTANCE_KM) {
            matching++
        }
    }

    if (matching < MIN_MATCHING_POINTS) {
        return false
    }

    return matching / overlapping >= MIN_MATCH_RATIO
}