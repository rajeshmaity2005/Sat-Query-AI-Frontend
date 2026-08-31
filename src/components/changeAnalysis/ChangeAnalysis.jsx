// src/components/changeAnalysis/ChangeAnalysis.jsx

import Card from "../common/Card";
import AnalysisHeader from "./AnalysisHeader";
import ImageComparison from "./ImageComparison";
import ChangeLegend from "./ChangeLegend";
import ConfidenceBar from "./ConfidenceBar";

function ChangeAnalysis() {
    return (
        <Card className="overflow-hidden">
            <AnalysisHeader />

            <ImageComparison />

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1b2630] px-4 py-3">
                <ChangeLegend />

                <ConfidenceBar />
            </div>
        </Card>
    );
}

export default ChangeAnalysis;