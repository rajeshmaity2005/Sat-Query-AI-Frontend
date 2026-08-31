// src/components/sidebar/SystemStatus.jsx

import {
    Activity,
} from "lucide-react";

function SystemStatus() {
    return (
        <div className="rounded-lg border border-[#1b2630] bg-[#101721] p-3">
            <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-white">
                    System Status
                </p>

                <Activity
                    size={14}
                    className="text-[#55d774]"
                />
            </div>

            <div className="mt-2 flex items-center gap-2 text-[11px] text-[#63db7b]">
                <span className="h-2 w-2 rounded-full bg-[#55d774]" />

                <span>All Systems Operational</span>
            </div>

            <div className="mt-3 flex h-6 items-end gap-[3px]">
                {[10, 16, 11, 19, 13, 22, 15, 20, 17, 24, 15, 21, 13, 18, 11, 16, 12, 20, 14, 18].map(
                    (height, index) => (
                        <span
                            key={index}
                            className="w-1 rounded-t bg-[#3ca85d]"
                            style={{
                                height: `${height}px`,
                            }}
                        />
                    )
                )}
            </div>
        </div>
    );
}

export default SystemStatus;