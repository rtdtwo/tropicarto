import type { Agency } from "../constants/agencies";
import { INTENSITY_SCALES, UNKNOWN_INTENSITY, type IntensityLevel } from "../constants/intensities";

export const getIntensity = (wind: number | null, agency: Agency): IntensityLevel => {
    if (wind === null || !Number.isFinite(wind) || wind < 0) { return UNKNOWN_INTENSITY }

    const scale = INTENSITY_SCALES[agency]

    if (!scale) { return UNKNOWN_INTENSITY }

    return scale.levels.findLast(level => wind >= level.minWind) ?? UNKNOWN_INTENSITY
}

export const getIntensityColor = (wind: number | null, agency: Agency): string => {
    return getIntensity(wind, agency).color
}

export const getIntensityLabel = (wind: number | null, agency: Agency): string => {
    return getIntensity(wind, agency).label
}

export const getIntensityCode = (wind: number | null, agency: Agency): string => {
    return getIntensity(wind, agency).code
}

export const getIntensityScale = (agency: Agency) => {
    return INTENSITY_SCALES[agency]
}