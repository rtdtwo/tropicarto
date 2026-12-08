import {
    Polyline,
    CircleMarker,
    Tooltip,
    Popup
} from "react-leaflet";

import { Box, Divider, Group, Stack, Text } from "@mantine/core";

import type { AgencyStorm } from "../types/storm";
import { getIntensity } from "../util/intensity";
import { getStormDisplayName } from "../util/stormDesignation";
import { AGENCIES } from "../constants/agencies";

import StormObservation from "./StormObservation";
import TrackDirection from "./TrackDirection";

interface StormTrackProps {
    storm: AgencyStorm;
}

const StormTrack = ({ storm }: StormTrackProps) => {
    const name = getStormDisplayName(storm);
    const agencyName = AGENCIES[storm.agency];

    const peakIntensity = getIntensity(
        storm.metadata.maxWind,
        storm.agency
    );

    return (
        <>
            {/* Intensity-colored track segments */}
            {storm.track.slice(1).map((point, index) => {
                const previous = storm.track[index];

                const intensity = getIntensity(
                    previous.wind,
                    storm.agency
                );

                return (
                    <Polyline
                        key={`segment-${index}`}
                        positions={[
                            [previous.lat, previous.lon],
                            [point.lat, point.lon]
                        ]}
                        pathOptions={{
                            color: intensity.color,
                            weight: 5,
                            opacity: 1,
                            lineCap: "round",
                            lineJoin: "round"
                        }}
                    >
                        <Tooltip sticky opacity={1} className="storm-track-tooltip">
                            <Stack gap={4} miw={220}>
                                <Text component="div" fw={700} size="sm">
                                    {name}
                                </Text>

                                <Text component="div" size="xs" c="dimmed">
                                    {storm.designation} · {storm.year}
                                </Text>

                                <Text component="div" size="xs" c="dimmed">
                                    {agencyName}
                                </Text>

                                <Group gap={6} wrap="nowrap">
                                    <Box
                                        w={10}
                                        h={10}
                                        bg={peakIntensity.color}
                                        style={{ borderRadius: "50%", flexShrink: 0 }}
                                    />

                                    <Text component="div" size="xs" fw={600}>
                                        {peakIntensity.label}
                                    </Text>
                                </Group>

                                <Divider my={2} />

                                <Group justify="space-between" wrap="nowrap">
                                    <Text component="div" size="xs" c="dimmed">
                                        Peak wind
                                    </Text>

                                    <Text component="div" size="xs" fw={600}>
                                        {storm.metadata.maxWind != null
                                            ? `${storm.metadata.maxWind} kt`
                                            : "N/A"}
                                    </Text>
                                </Group>

                                <Group justify="space-between" wrap="nowrap">
                                    <Text component="div" size="xs" c="dimmed">
                                        Min. pressure
                                    </Text>

                                    <Text component="div" size="xs" fw={600}>
                                        {storm.metadata.minPressure != null
                                            ? `${storm.metadata.minPressure} hPa`
                                            : "N/A"}
                                    </Text>
                                </Group>
                            </Stack>
                        </Tooltip>
                    </Polyline>
                );
            })}


            {/* Directional arrows */}
            <TrackDirection track={storm.track} />

            {/* Individual observations */}
            {storm.track.map((point, index) => {
                const intensity = getIntensity(
                    point.wind,
                    storm.agency
                );

                return (
                    <CircleMarker
                        key={`point-${index}`}
                        center={[point.lat, point.lon]}
                        radius={6}
                        pathOptions={{
                            color: "#ffffff",
                            weight: 1.5,
                            fillColor: intensity.color,
                            fillOpacity: 1,
                            opacity: 1
                        }}
                    >
                        <Tooltip
                            opacity={1}
                            direction="top"
                            offset={[0, -8]}
                            className="storm-tooltip"
                        >
                            <StormObservation
                                storm={storm}
                                point={point}
                            />
                        </Tooltip>

                        <Popup
                            minWidth={240}
                            maxWidth={300}
                            className="storm-popup"
                        >
                            <StormObservation
                                storm={storm}
                                point={point}
                            />
                        </Popup>
                    </CircleMarker>
                );
            })}
        </>
    );
};

export default StormTrack;