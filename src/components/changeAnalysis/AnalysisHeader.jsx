// src/components/changeAnalysis/AnalysisHeader.jsx

import {
    ArrowLeftRight,
} from "lucide-react";

import Button from "../common/Button";
import Dropdown from "../common/Dropdown";

import { useDashboard } from "../../context/DashboardContext";

function AnalysisHeader() {
    const {
        analysisType,
        setAnalysisType,
        swapImages,
    } = useDashboard();

    return (
        <div className="flex flex-col gap-3 p-4 pb-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 className="text-lg font-semibold text-white">
                    Change Analysis
                </h1>

                <p className="mt-1 text-xs text-[#78848c]">
                    Detect and analyze changes between two periods
                </p>
            </div>

            <div className="flex items-center gap-2">
                <Button
                    onClick={swapImages}
                >
                    <ArrowLeftRight size={15} />

                    <span className="hidden sm:inline">
                        Swap Images
                    </span>
                </Button>

                <Dropdown
                    value={analysisType}
                    onChange={setAnalysisType}
                    options={[
                        "NDVI",
                        "NDWI",
                        "Built-up",
                        "Change Mask",
                    ]}
                />
            </div>
        </div>
    );
}

export default AnalysisHeader;