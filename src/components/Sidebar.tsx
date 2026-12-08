import { Anchor, Badge, Card, Divider, Group, Select, Stack, Text } from "@mantine/core";
import { YearPicker } from "@mantine/dates";
import { BASINS, type Basin } from "../constants/basins";
import StormList from "./StormList";
import type { AgencyStorm } from "../types/storm";

type SidebarProps = {
    loading: boolean
    storms: AgencyStorm[]
    selectedBasin: Basin
    setSelectedBasin: (selectedBasin: Basin) => void
    selectedYear: number
    setSelectedYear: (selectedYear: number) => void
}

const Sidebar = (props: SidebarProps) => {
    const currentDate = new Date().toISOString().slice(0, 10);

    return <Stack p="md" h="100%" gap="md" style={{ minHeight: 0, overflow: "hidden" }}>

        <Stack gap="md" style={{ flexShrink: 0 }}>

            <Select
                label="Basin"
                value={props.selectedBasin}
                allowDeselect={false}
                placeholder="Pick a storm basin"
                data={Object.entries(BASINS).map(([value, label]) => ({ value, label }))}
                onChange={value => { if (value && Object.hasOwn(BASINS, value)) { props.setSelectedBasin(value as Basin) } }} />

            <Card padding="sm" withBorder>
                <YearPicker
                    value={`${props.selectedYear}-01-01`}
                    onChange={v => { props.setSelectedYear(Number((v ?? currentDate).slice(0, 4))) }}
                    maxDate={currentDate} />
            </Card>

            <Group justify="space-between">
                <Text fw={600} size="sm">Storms in {props.selectedYear}</Text>
                <Badge variant="light" color="cyan">{props.storms.length}</Badge>
            </Group>

        </Stack>

        <StormList loading={props.loading} storms={props.storms} />

        <Divider />

        <Text size="xs" c="dimmed" ta="center" lh={1.5} style={{ flexShrink: 0 }}>
            Independent and open source. Data courtesy of respective agencies. Not for operational forecasting. { } 
            <Anchor href="https://github.com/rtdtwo/tropicarto" target="_blank" rel="noopener noreferrer" size="xs" ta="center" underline="hover">
                View source code on GitHub
            </Anchor>.
        </Text>



    </Stack>
}

export default Sidebar;