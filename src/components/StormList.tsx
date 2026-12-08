import { Badge, Box, Card, Group, ScrollArea, Stack, Text } from "@mantine/core";
import { useMemo } from "react";
import type { AgencyStorm } from "../types/storm";
import { getIntensity } from "../util/intensity";
import { getStormDisplayName } from "../util/stormDesignation";

type StormListProps = {
    loading: boolean,
    storms: AgencyStorm[]
}

const getStormDates = (storm: AgencyStorm) => {
    const timestamps = storm.track
        .map(point => point.time ? Date.parse(point.time) : NaN)
        .filter(Number.isFinite);

    return {
        start: timestamps.length ? Math.min(...timestamps) : Infinity,
        end: timestamps.length ? Math.max(...timestamps) : Infinity
    };
};

const formatDate = (timestamp: number) => {
    if (!Number.isFinite(timestamp)) return "Unknown";

    return new Date(timestamp).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        timeZone: "UTC"
    });
};

const StormList = (props: StormListProps) => {
    const sortedStorms = useMemo(() => {
        return props.storms
            .map(storm => ({
                storm,
                ...getStormDates(storm)
            }))
            .sort((a, b) => {
                if (a.start === b.start) return 0;
                return a.start < b.start ? -1 : 1;
            });
    }, [props.storms]);

    return <ScrollArea
        flex={1}
        type="auto"
        offsetScrollbars
        style={{ minHeight: 0 }}>
        <Stack gap="xs">
            {props.loading ? (
                <Text size="sm" c="dimmed" ta="center">
                    Loading storms...
                </Text>
            ) : sortedStorms.length === 0 ? (
                <Text size="sm" c="dimmed" ta="center">
                    No storm data available
                </Text>
            ) : (
                sortedStorms.map(({ storm, start, end }) => {
                    const intensity = getIntensity(
                        storm.metadata.maxWind,
                        storm.agency
                    );

                    return (
                        <Card
                            key={`${storm.agency}-${storm.id}`}
                            padding="sm"
                            radius="md"
                            withBorder
                            style={{
                                borderLeft: `3px solid ${intensity.color}`
                            }}>
                            <Stack gap={5}>
                                <Group
                                    justify="space-between"
                                    wrap="nowrap">
                                    <Text fw={700} size="sm">
                                        {getStormDisplayName(storm)}
                                    </Text>

                                    <Badge
                                        size="xs"
                                        variant="outline"
                                        color={intensity.color}>
                                        {intensity.code}
                                    </Badge>
                                </Group>

                                <Text size="xs" c="dimmed">
                                    {formatDate(start)} – {formatDate(end)}
                                </Text>

                                <Group gap={6} wrap="nowrap">
                                    <Box
                                        w={9}
                                        h={9}
                                        bg={intensity.color}
                                        style={{
                                            borderRadius: "50%",
                                            flexShrink: 0
                                        }}
                                    />

                                    <Text size="xs">
                                        {intensity.label}
                                    </Text>
                                </Group>

                                <Group
                                    justify="space-between"
                                    gap="xs">
                                    <Text size="xs" fw={500}>
                                        {storm.metadata.maxWind != null ? `${storm.metadata.maxWind} kt`
                                            : "N/A"}
                                    </Text>

                                    <Text size="xs" fw={500}>
                                        {storm.metadata.minPressure != null
                                            ? `${storm.metadata.minPressure} hPa`
                                            : "N/A"}
                                    </Text>

                                    <Text size="xs" c="dimmed">
                                        {storm.agency}
                                    </Text>
                                </Group>
                            </Stack>
                        </Card>
                    );
                })
            )}
        </Stack>
    </ScrollArea>
}

export default StormList