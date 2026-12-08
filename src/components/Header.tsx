import { Burger, Divider, Group, Image, Text, Flex } from "@mantine/core"

type HeaderProps = {
    opened: boolean
    toggle: () => void
}

const Header = (props: HeaderProps) => {
    return <Flex h="100%" px="md" gap="sm" pos="relative" align="center" justify={{ base: "center", sm: "flex-start" }}>
        <Burger opened={props.opened} onClick={props.toggle} hiddenFrom="sm" size="sm" aria-label="Toggle navigation"
            style={{
                position: "absolute",
                left: "var(--mantine-spacing-md)",
                top: "50%",
                transform: "translateY(-50%)"
            }} />

        <Group gap={10} wrap="nowrap">
            <Image src="/logo.png" w={36} h={36} alt="Tropicarto logo" />
            <Text fw={800} fz={26} lts={-1} c="white">tropicarto</Text>
        </Group>

        <Divider orientation="vertical" my="lg" visibleFrom="sm" />

        <Text size="sm" c="dimmed" visibleFrom="sm">Tropical Cyclone Atlas</Text>
    </Flex>
}

export default Header