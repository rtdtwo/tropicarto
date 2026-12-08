import { AppShell, AppShellHeader, AppShellMain, AppShellNavbar } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks";
import Sidebar from "./Sidebar";
import Map from "./Map";
import { useEffect, useState } from "react";
import { type Basin } from "../constants/basins";
import type { AgencyStorm } from "../types/storm";
import { getStorms } from "../services/bestTrack";
import Header from "./Header";

const Shell = () => {
    const currentYear = Number(new Date().toISOString().slice(0, 4));

    const [opened, { toggle }] = useDisclosure();
    const [selectedBasin, setSelectedBasin] = useState<Basin>("NIO")
    const [selectedYear, setSelectedYear] = useState<number>(currentYear);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null | undefined>(null);
    const [storms, setStorms] = useState<AgencyStorm[]>([]);

    const getStormsForYearAndBasin = (controller: AbortController) => {
        getStorms(selectedBasin, selectedYear, controller.signal)
            .then(data => {
                if (!controller.signal.aborted) {
                    setStorms(data);
                    console.log(data)
                }
            })
            .catch(error => {
                if (!controller.signal.aborted) {
                    setError(error.message);
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });
    }

    useEffect(() => {
        const controller = new AbortController();

        setLoading(true);
        setError(null);
        setStorms([]);

        getStormsForYearAndBasin(controller)

        return () => controller.abort();

    }, [selectedBasin, selectedYear])

    return <AppShell
        padding={0}
        header={{ height: 60 }}
        navbar={{
            width: 300,
            breakpoint: 'sm',
            collapsed: { mobile: !opened },
        }}>

        <AppShellHeader>
            <Header opened={opened} toggle={toggle} />
        </AppShellHeader>

        <AppShellNavbar
            className="tropicarto-sidebar"
            maw={{ base: "min(320px, 85vw)", sm: 300 }}
            style={{ overflow: "hidden" }}>
            <Sidebar
                loading={loading}
                storms={storms}
                selectedBasin={selectedBasin}
                selectedYear={selectedYear}
                setSelectedBasin={setSelectedBasin}
                setSelectedYear={setSelectedYear} />
        </AppShellNavbar>

        <AppShellMain m={0}>
            <Map error={error} loading={loading} storms={storms} />
        </AppShellMain>

    </AppShell>
}

export default Shell