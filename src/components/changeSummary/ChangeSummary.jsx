// src/components/changeSummary/ChangeSummary.jsx

import Card from "../common/Card";
import ChangeSummaryChart from "./ChangeSummaryChart";

function ChangeSummary() {
    return (
        <Card className="p-4">
            <div className="mb-4">
                <h2 className="text-sm font-semibold text-white">
                    Change Summary
                </h2>

                <p className="mt-1 text-[11px] text-[#758189]">
                    Distribution of detected changes
                </p>
            </div>

            <ChangeSummaryChart />
        </Card>
    );
}

export default ChangeSummary;