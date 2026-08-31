// src/components/changeAnalysis/ChangeDetectionImage.jsx

import Dropdown from "../common/Dropdown";
import ImageControls from "./ImageControls";

import { useDashboard } from "../../context/DashboardContext";

function ChangeDetectionImage() {
    const {
        changeDetectionType,
        setChangeDetectionType,
    } = useDashboard();

    return (
        <div className="overflow-hidden rounded-lg border border-[#202b35] bg-[#0a1017]">
            <div className="flex items-center justify-between gap-2 border-b border-[#202b35] px-3 py-2">
                <p className="text-xs font-medium text-white">
                    Change Detection
                </p>

                <Dropdown
                    value={changeDetectionType}
                    onChange={setChangeDetectionType}
                    options={[
                        "AI Analysis",
                        "Raw Mask",
                        "NDVI",
                    ]}
                    className="px-2 py-1 text-[11px]"
                />
            </div>

            <div className="relative aspect-[1.55] overflow-hidden bg-[#48533d]">
                <div className="absolute inset-0 bg-[linear-gradient(125deg,#66744a,#53623d,#7a7549,#465b3a)]" />

                <div className="absolute inset-[10%_8%] bg-[linear-gradient(125deg,transparent_14%,#c77c4c_15%_28%,transparent_29%),linear-gradient(25deg,transparent_38%,#b84c4e_39%_53%,transparent_54%),linear-gradient(145deg,transparent_62%,#d0a34c_63%_76%,transparent_77%)] opacity-90" />

                <div className="absolute inset-[20%_10%] bg-[radial-gradient(circle_at_25%_35%,#e85d59_0_7%,transparent_8%),radial-gradient(circle_at_65%_28%,#e4ba4b_0_9%,transparent_10%),radial-gradient(circle_at_78%_67%,#dc5556_0_8%,transparent_9%),radial-gradient(circle_at_42%_75%,#4cae62_0_10%,transparent_11%)]" />

                <div className="absolute left-[-20%] top-[43%] h-[24%] w-[150%] rotate-[-14deg] rounded-[50%] bg-[#465f62]/70 blur-[2px]" />

                <div className="absolute inset-0 bg-[linear-gradient(30deg,transparent_47%,rgba(230,220,183,.5)_48%_49%,transparent_50%),linear-gradient(-35deg,transparent_58%,rgba(230,220,183,.4)_59%_60%,transparent_61%)]" />

                <div className="absolute inset-0 bg-[#d95155]/20 mix-blend-screen" />

                <ImageControls />
            </div>
        </div>
    );
}

export default ChangeDetectionImage;