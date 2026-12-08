import { Box, Divider, Group, Stack, Text } from "@mantine/core";

import type { AgencyStorm, TrackPoint } from "../types/storm";
import { AGENCIES } from "../constants/agencies";
import { getIntensity } from "../util/intensity";
import { getStormDisplayName } from "../util/stormDesignation";

interface StormObservationProps {
    storm: AgencyStorm;
    point: TrackPoint;
}

const StormObservation = ({ storm, point }: StormObservationProps) => {
    const intensity = getIntensity(point.wind, storm.agency);

    const rows = [
        {
            label: "Latitude",
            value: `${point.lat.toFixed(1)}°`
        },
        {
            label: "Longitude",
            value: `${point.lon.toFixed(1)}°`
        },
        {
            label: "Wind speed",
            value: point.wind != null ? `${point.wind} kt` : "N/A"
        },
        {
            label: "Central pressure",
            value: point.pressure != null
                ? `${point.pressure} hPa`
                : "N/A"
        },
        ...(point.ci != null
            ? [{ label: "CI number", value: point.ci }]
            : [])
    ];

    return (
        <Stack gap={5} miw={220}>
            <Text component="div" fw={700} size="md">
                {getStormDisplayName(storm)}
            </Text>

            <Text component="div" size="xs" c="dimmed">
                {[storm.designation, storm.year]
                    .filter(Boolean)
                    .join(" · ")}
            </Text>

            <Text component="div" size="xs" c="dimmed">
                {AGENCIES[storm.agency]}
            </Text>

            <Group gap={6} wrap="nowrap" mt={3}>
                <Box
                    w={10}
                    h={10}
                    bg={intensity.color}
                    style={{
                        borderRadius: "50%",
                        flexShrink: 0
                    }}
                />

                <Text component="div" size="xs" fw={600}>
                    {intensity.label}
                </Text>
            </Group>

            <Divider my={3} />

            <Text component="div" size="xs" fw={500}>
                {point.time
                    ? point.time.replace("T", " ").replace("Z", " UTC")
                    : "Unknown observation time"}
            </Text>

            {rows.map(row => (
                <Group
                    key={row.label}
                    justify="space-between"
                    wrap="nowrap"
                    gap={20}
                >
                    <Text component="div" size="xs" c="dimmed">
                        {row.label}
                    </Text>

                    <Text component="div" size="xs" fw={500}>
                        {row.value}
                    </Text>
                </Group>
            ))}
        </Stack>
    );
};

export default StormObservation;