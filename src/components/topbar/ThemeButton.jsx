// src/components/topbar/ThemeButton.jsx

import {
    Sun,
    Moon,
} from "lucide-react";

import { useDashboard } from "../../context/DashboardContext";

function ThemeButton() {
    const {
        theme,
        toggleTheme,
    } = useDashboard();

    return (
        <button
            onClick={toggleTheme}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#202b35] bg-[#101721] text-[#9ca7ad] transition hover:bg-[#18212b] hover:text-white"
            aria-label="Toggle theme"
        >
            {theme === "dark" ? (
                <Sun size={18} />
            ) : (
                <Moon size={18} />
            )}
        </button>
    );
}

export default ThemeButton;