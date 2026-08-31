// src/components/layout/Sidebar.jsx

import {
    X,
} from "lucide-react";

import Logo from "../sidebar/Logo";
import Navigation from "../sidebar/Navigation";
import SessionCard from "../sidebar/SessionCard";
import SystemStatus from "../sidebar/SystemStatus";
import TeamProfile from "../sidebar/TeamProfile";

import { useDashboard } from "../../context/DashboardContext";

function Sidebar() {
    const {
        mobileSidebarOpen,
        setMobileSidebarOpen,
    } = useDashboard();

    return (
        <>
            {mobileSidebarOpen && (
                <button
                    onClick={() => setMobileSidebarOpen(false)}
                    className="fixed inset-0 z-40 bg-black/60 lg:hidden"
                    aria-label="Close sidebar"
                />
            )}

            <aside
                className={`
                    fixed left-0 top-0 z-50 h-screen w-[228px]
                    border-r border-[#1b2530]
                    bg-[#0b1119]
                    transition-transform duration-300
                    lg:block
                    ${
                        mobileSidebarOpen
                            ? "translate-x-0"
                            : "-translate-x-full lg:translate-x-0"
                    }
                `}
            >
                <div className="flex h-full flex-col overflow-y-auto p-3">
                    <div className="flex items-center justify-between">
                        <Logo />

                        <button
                            onClick={() =>
                                setMobileSidebarOpen(false)
                            }
                            className="mb-5 flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-[#151d26] hover:text-white lg:hidden"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    <Navigation />

                    <div className="mt-auto space-y-3 pt-4">
                        <SessionCard />
                        <SystemStatus />
                        <TeamProfile />
                    </div>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;