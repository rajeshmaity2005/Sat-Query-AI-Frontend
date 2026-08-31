// src/components/analysisTools/AnalysisTools.jsx

import Card from "../common/Card";
import ToolButton from "./ToolButton";

const tools = [
    {
        title: "Visual Q&A",
        description: "Ask questions about your imagery",
        icon: "⌁",
    },
    {
        title: "Change Detection",
        description: "Find changes between time periods",
        icon: "▱",
    },
    {
        title: "Optical + SAR",
        description: "Combine multi-sensor data analysis",
        icon: "◉",
    },
    {
        title: "Grounding",
        description: "Find and locate specific objects",
        icon: "◎",
    },
    {
        title: "Captioning",
        description: "Generate detailed image descriptions",
        icon: "▤",
    },
];

function AnalysisTools() {
    return (
        <Card className="p-4">
            <div className="mb-4">
                <h2 className="text-sm font-semibold text-white">
                    Analysis Tools
                </h2>

                <p className="mt-1 text-[11px] text-[#758189]">
                    Choose an analysis type or ask AI anything
                </p>
            </div>

            <div className="grid grid-cols-2 gap-2 lg:grid-cols-5">
                {tools.map((tool) => (
                    <ToolButton
                        key={tool.title}
                        {...tool}
                    />
                ))}
            </div>
        </Card>
    );
}

export default AnalysisTools;