// src/components/analysisTools/ToolButton.jsx

import { useDashboard } from "../../context/DashboardContext";

function ToolButton({
    title,
    description,
    icon,
}) {
    const {
        selectedTool,
        setSelectedTool,
    } = useDashboard();

    const active = selectedTool === title;

    return (
        <button
            onClick={() =>
                setSelectedTool(title)
            }
            className={`
                rounded-lg border p-3 text-left transition
                ${
                    active
                        ? "border-[#4bcf6c] bg-[#143027]"
                        : "border-[#202b35] bg-[#101720] hover:border-[#35434e] hover:bg-[#151e28]"
                }
            `}
        >
            <div
                className={`
                    mb-3 flex h-9 w-9 items-center justify-center
                    rounded-md text-lg
                    ${
                        active
                            ? "bg-[#1e4930] text-[#70d985]"
                            : "bg-[#17212a] text-[#70d985]"
                    }
                `}
            >
                {icon}
            </div>

            <p className="text-xs font-medium text-[#d3d9db]">
                {title}
            </p>

            <p className="mt-1 text-[9px] leading-4 text-[#6f7a81]">
                {description}
            </p>
        </button>
    );
}

export default ToolButton;