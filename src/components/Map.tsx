import { Box, LoadingOverlay } from "@mantine/core";
import { MapContainer, TileLayer } from "react-leaflet";

import type { AgencyStorm } from "../types/storm";
import StormTrack from "./StormTrack";
import IntensityLegend from "./IntensityLegend";
import FitStormBounds from "./FitStormBounds";

export type MapProps = {
    loading: boolean;
    error?: string | null;
    storms: AgencyStorm[];
};

const Map = (props: MapProps) => {
    const agencies = [
        ...new Set(props.storms.map(storm => storm.agency))
    ];

    return (
        <Box
            pos="relative"
            h="calc(100dvh - 60px)"
            w="100%"
            style={{ isolation: "isolate" }}
        >
            <LoadingOverlay
                visible={props.loading}
                zIndex={2000}
                overlayProps={{ radius: 0, blur: 2 }}
                loaderProps={{ type: "bars" }}
            />

            <MapContainer
                center={[0, 0]}
                zoom={3}
                zoomSnap={0.25}
                zoomDelta={0.5}
                scrollWheelZoom={true}
                preferCanvas={true}
                style={{
                    height: "100%",
                    width: "100%",
                    zIndex: 0,
                    isolation: "isolate"
                }}>
                <FitStormBounds storms={props.storms} />

                <TileLayer
                    attribution="&copy; Esri"
                    url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                />

                {props.storms.map(storm => (
                    <StormTrack
                        key={`${storm.agency}-${storm.id}`}
                        storm={storm}/>
                ))}
            </MapContainer>
            
            {!props.loading && agencies.length > 0 && (
                <Box
                    pos="absolute"
                    bottom={30}
                    right={15}
                    style={{ zIndex: 1000 }}
                >
                    <IntensityLegend agencies={agencies} />
                </Box>
            )}
        </Box>
    );
};

export default Map;