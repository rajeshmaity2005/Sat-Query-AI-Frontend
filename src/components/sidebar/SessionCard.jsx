// src/components/sidebar/SessionCard.jsx

import {
    Radio,
} from "lucide-react";

function SessionCard() {
    return (
        <div className="rounded-lg border border-[#1b2630] bg-[#101721] p-3">
            <div className="flex items-center gap-2 text-xs text-[#6fe684]">
                <span className="h-2 w-2 rounded-full bg-[#58db73]" />

                <span>Active Session</span>
            </div>

            <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[#9ca5aa]">
                <Radio size={12} />

                <span>Session-250520-1147</span>
            </div>
        </div>
    );
}

export default SessionCard;