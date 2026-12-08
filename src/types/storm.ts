import type { Agency } from "../constants/agencies";

export interface StormMetadata {
    maxWind: number | null;
    minPressure: number | null;
}

export interface TrackPoint {
    time: string | null;
    lat: number;
    lon: number;
    wind: number | null;
    pressure: number | null;

    ci?: number | null;
    pressureDrop?: number | null;
    outermostIsobar?: number | null;
    isobarDiameter?: string | null;

    sourceRow?: number;
    sourceNotes?: Record<string, string>;
}

export interface Storm {
    id: string;
    name: string | null;
    year: number;
    sourceSerial: string | null;
    subBasin: string | null;
    metadata: StormMetadata;
    track: TrackPoint[];
}

export interface AgencyStorm extends Storm {
    agency: Agency;
    designation?: string;
}