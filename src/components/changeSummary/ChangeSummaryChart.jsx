// src/components/changeSummary/ChangeSummaryChart.jsx

import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
} from "recharts";

const data = [
    {
        name: "No Change",
        value: 61.3,
        color: "#3dbb65",
    },
    {
        name: "Minor Change",
        value: 20.4,
        color: "#e5b64b",
    },
    {
        name: "Major Change",
        value: 18.3,
        color: "#e45659",
    },
];

function ChangeSummaryChart() {
    return (
        <div className="grid items-center gap-5 sm:grid-cols-[180px_1fr]">
            <div className="relative h-[180px]">
                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={53}
                            outerRadius={75}
                            paddingAngle={1}
                            stroke="none"
                        >
                            {data.map((item) => (
                                <Cell
                                    key={item.name}
                                    fill={item.color}
                                />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[10px] text-[#778289]">
                        Total Area
                    </span>

                    <span className="text-xl font-semibold text-white">
                        100%
                    </span>
                </div>
            </div>

            <div className="space-y-4">
                {data.map((item) => (
                    <div
                        key={item.name}
                        className="flex items-center justify-between"
                    >
                        <div className="flex items-center gap-2">
                            <span
                                className="h-2.5 w-2.5 rounded-full"
                                style={{
                                    backgroundColor:
                                        item.color,
                                }}
                            />

                            <span className="text-xs text-[#9ca5aa]">
                                {item.name}
                            </span>
                        </div>

                        <span className="text-xs font-semibold text-white">
                            {item.value}%
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ChangeSummaryChart;