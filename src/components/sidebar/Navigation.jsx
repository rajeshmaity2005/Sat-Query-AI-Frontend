// src/components/sidebar/Navigation.jsx

import {
    House,
    MessageSquare,
    GitCompareArrows,
    Layers3,
    Map,
    Library,
    FileText,
    Settings,
} from "lucide-react";

import { useDashboard } from "../../context/DashboardContext";

const navigationData = [
    {
        label: "Dashboard",
        icon: House,
    },
    {
        label: "Ask AI (Chat)",
        icon: MessageSquare,
    },
    {
        label: "Compare (Change)",
        icon: GitCompareArrows,
    },
    {
        label: "Optical + SAR",
        icon: Layers3,
    },
    {
        label: "Map Explorer",
        icon: Map,
    },
    {
        label: "Data Library",
        icon: Library,
    },
    {
        label: "Reports",
        icon: FileText,
    },
    {
        label: "Settings",
        icon: Settings,
    },
];

function Navigation() {
    const {
        activeNavigation,
        setActiveNavigation,
        setMobileSidebarOpen,
    } = useDashboard();

    function handleNavigation(label) {
        setActiveNavigation(label);
        setMobileSidebarOpen(false);
    }

    return (
        <nav className="space-y-1">
            {navigationData.map((item) => {
                const Icon = item.icon;

                const active =
                    activeNavigation === item.label;

                return (
                    <button
                        key={item.label}
                        onClick={() =>
                            handleNavigation(item.label)
                        }
                        className={`
                            flex w-full items-center gap-3
                            rounded-lg px-3 py-2.5
                            text-left text-sm transition
                            ${
                                active
                                    ? "bg-[#143027] text-[#65e47d]"
                                    : "text-[#9aa4aa] hover:bg-[#121b24] hover:text-white"
                            }
                        `}
                    >
                        <Icon
                            size={18}
                            strokeWidth={1.8}
                        />

                        <span>{item.label}</span>
                    </button>
                );
            })}
        </nav>
    );
}

export default Navigation;