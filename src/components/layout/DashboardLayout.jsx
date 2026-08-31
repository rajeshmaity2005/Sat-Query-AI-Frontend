// src/components/layout/DashboardLayout.jsx

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import RightPanel from "./RightPanel";

function DashboardLayout({ children }) {
    return (
        <div className="min-h-screen bg-[#080d14] text-white transition-colors duration-300 dark:bg-[#080d14]">
            <Sidebar />

            <div className="min-h-screen lg:ml-[228px] 2xl:mr-[320px]">
                <Topbar />

                <main className="p-3 sm:p-4">
                    {children}
                </main>
            </div>

            <RightPanel />
        </div>
    );
}

export default DashboardLayout;