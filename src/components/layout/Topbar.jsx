// src/components/layout/Topbar.jsx

import {
    Menu,
} from "lucide-react";

import SearchBar from "../topbar/SearchBar";
import UploadButton from "../topbar/UploadButton";
import ThemeButton from "../topbar/ThemeButton";

import { useDashboard } from "../../context/DashboardContext";

function Topbar() {
    const {
        setMobileSidebarOpen,
    } = useDashboard();

    return (
        <header className="sticky top-0 z-30 border-b border-[#17212b] bg-[#080d14]/95 p-3 backdrop-blur sm:p-4">
            <div className="flex items-center gap-2 sm:gap-3">
                <button
                    onClick={() =>
                        setMobileSidebarOpen(true)
                    }
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#202b35] bg-[#101721] text-gray-400 lg:hidden"
                >
                    <Menu size={20} />
                </button>

                <SearchBar />

                <UploadButton />

                <ThemeButton />
            </div>
        </header>
    );
}

export default Topbar;