// src/components/changeAnalysis/ChangeLegend.jsx

function ChangeLegend() {
    const items = [
        {
            color: "bg-[#43b965]",
            label: "No Change",
        },
        {
            color: "bg-[#f2bd4e]",
            label: "Minor Change",
        },
        {
            color: "bg-[#ed5759]",
            label: "Major Change",
        },
    ];

    return (
        <div className="flex flex-wrap items-center gap-4">
            {items.map((item) => (
                <div
                    key={item.label}
                    className="flex items-center gap-2 text-[11px] text-[#9aa4a9]"
                >
                    <span
                        className={`h-2 w-2 rounded-full ${item.color}`}
                    />

                    <span>{item.label}</span>
                </div>
            ))}
        </div>
    );
}

export default ChangeLegend;