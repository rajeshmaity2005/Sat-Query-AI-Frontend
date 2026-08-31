// src/components/sidebar/TeamProfile.jsx

import {
    ChevronDown,
} from "lucide-react";

function TeamProfile() {
    return (
        <button className="flex w-full items-center gap-2 rounded-lg border border-[#1b2630] bg-[#101721] p-2.5 text-left">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3c9f59] text-xs font-bold text-white">
                AK
            </div>

            <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-white">
                    AK Team
                </p>

                <p className="text-[10px] text-[#7e898f]">
                    Researcher
                </p>
            </div>

            <ChevronDown
                size={15}
                className="text-[#758087]"
            />
        </button>
    );
}

export default TeamProfile;