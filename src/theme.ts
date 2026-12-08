import { createTheme, type MantineColorsTuple } from "@mantine/core";

const dark: MantineColorsTuple = [
    "#E8F0F7",
    "#C4D4E3",
    "#91A8BE",
    "#657F96",
    "#456077",
    "#29465C",
    "#1D374C",
    "#172E42",
    "#102437",
    "#081421"
];

export const theme = createTheme({
    primaryColor: "cyan",
    primaryShade: {
        light: 6,
        dark: 6
    },

    colors: {
        dark
    },

    fontFamily: "Inter, system-ui, sans-serif",

    headings: {
        fontFamily: "Inter, system-ui, sans-serif",
        fontWeight: "700"
    },

    defaultRadius: "md",

    autoContrast: true
});