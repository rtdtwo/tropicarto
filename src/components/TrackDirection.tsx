import { useMemo, useState } from "react";
import {Polyline, useMap, useMapEvents} from "react-leaflet";

import type { LatLng } from "leaflet";
import type { TrackPoint } from "../types/storm";

interface TrackDirectionProps {
    track: TrackPoint[];
}

const TrackDirection = ({ track }: TrackDirectionProps) => {
    const map = useMap();
    const [zoom, setZoom] = useState(map.getZoom());

    useMapEvents({
        zoomend: () => setZoom(map.getZoom())
    });

    const arrows = useMemo(() => {
        const result: LatLng[][] = [];

        const minSegmentLength = 30;
        const arrowLength = 5;
        const arrowWidth = 2;

        for (let i = 1; i < track.length; i++) {
            const previous = track[i - 1];
            const current = track[i];

            const start = map.project(
                [previous.lat, previous.lon], zoom
            );

            const end = map.project(
                [current.lat, current.lon], zoom
            );

            const dx = end.x - start.x;
            const dy = end.y - start.y;

            const length = Math.hypot(dx, dy);

            // Avoid clutter between closely spaced markers.
            if (length < minSegmentLength) continue;

            // Unit direction vector.
            const ux = dx / length;
            const uy = dy / length;

            // Perpendicular unit vector.
            const px = -uy;
            const py = ux;

            // Midpoint of the track segment.
            const mx = (start.x + end.x) / 2;
            const my = (start.y + end.y) / 2;

            const tip = map.unproject([
                mx + ux * arrowLength / 2,
                my + uy * arrowLength / 2
            ], zoom);

            const left = map.unproject([
                mx - ux * arrowLength / 2 + px * arrowWidth,
                my - uy * arrowLength / 2 + py * arrowWidth
            ], zoom);

            const right = map.unproject([
                mx - ux * arrowLength / 2 - px * arrowWidth,
                my - uy * arrowLength / 2 - py * arrowWidth
            ], zoom);

            result.push([left, tip, right]);
        }

        return result;
    }, [track, zoom, map]);

    if (arrows.length === 0) return null;

    return (
        <Polyline
            positions={arrows}
            interactive={false}
            smoothFactor={0}
            pathOptions={{
                color: "#ffffff",
                weight: 1.5,
                opacity: 1,
                lineCap: "round",
                lineJoin: "round"
            }}
        />
    );
};

export default TrackDirection;