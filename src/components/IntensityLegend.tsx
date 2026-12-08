import { Box, Group, Paper, Stack, Text, Divider } from "@mantine/core"
import { Collapse, UnstyledButton } from "@mantine/core"
import { useDisclosure, useMediaQuery } from "@mantine/hooks"
import { AGENCIES, type Agency } from "../constants/agencies"
import { getIntensityScale } from "../util/intensity"

interface IntensityLegendProps {
    agencies: Agency[]
}

const IntensityLegend = ({ agencies }: IntensityLegendProps) => {
    const isMobile = useMediaQuery("(max-width: 47.99em)", false, {
        getInitialValueInEffect: false
    })

    const [expanded, { toggle }] = useDisclosure(!isMobile)

    if (agencies.length === 0) return null

    return (
        <Paper shadow="md" radius="md" p="sm" withBorder style={{ minWidth: expanded ? 240 : 160, maxWidth: "calc(100vw - 30px)" }}>
            <UnstyledButton w="100%" onClick={toggle} aria-expanded={expanded} aria-label="Toggle intensity legend">
                <Group justify="space-between" gap="md" wrap="nowrap">
                    <Text fw={700} size="sm">Intensity Scale</Text>

                    <Box component="span" style={{
                        display: "flex",
                        transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 150ms ease"
                    }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m6 15 6-6 6 6" />
                        </svg>
                    </Box>
                </Group>
            </UnstyledButton>

            <Collapse expanded={expanded} transitionDuration={150}>
                <Stack gap="sm" mt="sm" style={{ maxHeight: "40dvh", overflowY: "auto" }}>
                    {agencies.map((agency, agencyIndex) => {
                        const scale = getIntensityScale(agency)

                        return (
                            <Stack key={agency} gap={5}>
                                {agencyIndex > 0 && <Divider />}

                                <Text size="xs" fw={600}>
                                    {AGENCIES[agency]}
                                </Text>

                                {!scale ? (<Text size="xs" c="dimmed">Classification unavailable</Text>) : (
                                    <>
                                        <Text size="xs" c="dimmed" mb={4}>{scale.averagingPeriod}-minute sustained winds</Text>

                                        {scale.levels.map((level, index) => {
                                            const nextLevel = scale.levels[index + 1]
                                            const range = nextLevel ? `${level.minWind}–${nextLevel.minWind - 1}` : `≥ ${level.minWind}`

                                            return (
                                                <Group key={level.code} gap={8} wrap="nowrap">
                                                    <Box w={10} h={10} bg={level.color} style={{ borderRadius: "50%", flexShrink: 0 }} />
                                                    <Text size="xs" flex={1}>{level.label}</Text>
                                                    <Text size="xs" c="dimmed" style={{ whiteSpace: "nowrap" }}>{range} kt</Text>
                                                </Group>
                                            )
                                        })}
                                    </>
                                )}
                            </Stack>
                        )
                    })}

                    <Divider />

                    <Group gap={8}>
                        <Box w={10} h={10} bg="#808080" style={{ borderRadius: "50%" }} />
                        <Text size="xs">Unknown intensity</Text>
                    </Group>
                </Stack>
            </Collapse>
        </Paper>
    )
}

export default IntensityLegend