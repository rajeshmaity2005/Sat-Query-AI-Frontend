// src/components/changeAnalysis/SatelliteImage.jsx

import {
    MapPin,
} from "lucide-react";

import Dropdown from "../common/Dropdown";
import ImageControls from "./ImageControls";

import { useDashboard } from "../../context/DashboardContext";

function SatelliteImage({ position }) {
    const {
        image1Date,
        image2Date,
        image1Type,
        image2Type,
        setImage1Type,
        setImage2Type,
    } = useDashboard();

    const isFirst = position === "first";

    const date = isFirst
        ? image1Date
        : image2Date;

    const type = isFirst
        ? image1Type
        : image2Type;

    const setType = isFirst
        ? setImage1Type
        : setImage2Type;

    return (
        <div className="overflow-hidden rounded-lg border border-[#202b35] bg-[#0a1017]">
            <div className="flex items-center justify-between gap-2 border-b border-[#202b35] px-3 py-2">
                <p className="truncate text-xs font-medium text-white">
                    Image {isFirst ? "1" : "2"} - {date}
                </p>

                <Dropdown
                    value={type}
                    onChange={setType}
                    options={[
                        "Optical",
                        "SAR",
                        "Thermal",
                    ]}
                    className="px-2 py-1 text-[11px]"
                />
            </div>

            <div className="relative aspect-[1.55] overflow-hidden bg-[#46553e]">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,#657548_0%,#4e663d_25%,#7d8050_45%,#4c633b_65%,#727a4c_100%)]" />

                <div className="absolute left-[-10%] top-[42%] h-[25%] w-[125%] rotate-[-14deg] rounded-[50%] bg-[#536b70] blur-[2px]" />

                <div className="absolute left-[4%] top-[5%] h-[34%] w-[43%] rotate-[-12deg] border border-[#dce8b9]/20 bg-[#6c7949]" />

                <div className="absolute right-[5%] top-[5%] h-[40%] w-[30%] rotate-[-12deg] border border-[#dce8b9]/20 bg-[#59683d]" />

                <div className="absolute bottom-[5%] left-[12%] h-[30%] w-[40%] rotate-[-12deg] border border-[#dce8b9]/20 bg-[#798151]" />

                <div className="absolute bottom-[4%] right-[10%] h-[28%] w-[32%] rotate-[-12deg] border border-[#dce8b9]/20 bg-[#5e7042]" />

                <div className="absolute left-[-10%] top-[62%] h-[7px] w-[125%] rotate-[8deg] bg-[#837f6d]/70" />

                <div className="absolute right-[-15%] top-[32%] h-[5px] w-[90%] rotate-[-35deg] bg-[#837f6d]/70" />

                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:28px_28px]" />

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,.12),transparent_30%)]" />

                <ImageControls />

                <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded bg-black/45 px-1.5 py-1 text-[9px] text-white">
                    <MapPin size={10} />
                    <span>Satellite view</span>
                </div>
            </div>
        </div>
    );
}

export default SatelliteImage;