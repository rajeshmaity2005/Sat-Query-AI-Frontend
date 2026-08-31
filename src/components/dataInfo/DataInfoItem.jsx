// src/components/dataInfo/DataInfoItem.jsx

function DataInfoItem({
    label,
    value,
    status,
}) {
    return (
        <div className="flex items-center justify-between gap-4 py-2.5">
            <span className="text-[11px] text-[#737e85]">
                {label}
            </span>

            <span
                className={`flex items-center gap-1.5 text-right text-[11px] font-medium ${
                    status
                        ? "text-[#5bd773]"
                        : "text-[#cbd2d4]"
                }`}
            >
                {status && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#55d774]" />
                )}

                {value}
            </span>
        </div>
    );
}

export default DataInfoItem;