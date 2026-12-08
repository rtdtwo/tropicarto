import { useEffect } from "react";
import { useMap } from "react-leaflet";
import { latLngBounds } from "leaflet";

import type { AgencyStorm } from "../types/storm";

const FitStormBounds = ({ storms }: { storms: AgencyStorm[] }) => {
    const map = useMap();

    useEffect(() => {
        const bounds = latLngBounds([]);

        storms.forEach(storm => {
            storm.track.forEach(point => {
                bounds.extend([point.lat, point.lon]);
            });
        });

        if (bounds.isValid()) {
            map.fitBounds(bounds, {
                padding: [15, 15],
                maxZoom: 10,
                animate: true,
                duration: 0.8
            });
        }
    }, [storms, map]);

    return null;
};

export default FitStormBounds;