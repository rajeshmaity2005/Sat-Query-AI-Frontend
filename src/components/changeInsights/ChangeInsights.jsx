// src/components/changeInsights/ChangeInsights.jsx

import Card from "../common/Card";
import InsightCard from "./InsightCard";

const insights = [
    {
        title: "Built-up Expansion",
        value: "+18.7%",
        amount: "↑ 2.3 km²",
        icon: "▥",
        type: "red",
    },
    {
        title: "Vegetation Change",
        value: "-12.4%",
        amount: "↓ 1.8 km²",
        icon: "♧",
        type: "green",
    },
    {
        title: "Water Change",
        value: "+0.6%",
        amount: "↑ 0.1 km²",
        icon: "◊",
        type: "blue",
    },
    {
        title: "Road Network",
        value: "+8.9%",
        amount: "↑ 0.7 km²",
        icon: "╱",
        type: "yellow",
    },
];

function ChangeInsights() {
    return (
        <Card className="p-4">
            <div className="mb-4">
                <h2 className="text-sm font-semibold text-white">
                    Change Insights
                </h2>

                <p className="mt-1 text-[11px] text-[#758189]">
                    Detected changes across major categories
                </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
                {insights.map((insight) => (
                    <InsightCard
                        key={insight.title}
                        {...insight}
                    />
                ))}
            </div>
        </Card>
    );
}

export default ChangeInsights;