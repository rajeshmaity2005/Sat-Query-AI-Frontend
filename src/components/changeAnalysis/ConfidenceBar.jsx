// src/components/changeAnalysis/ConfidenceBar.jsx

function ConfidenceBar() {
    return (
        <div className="flex min-w-[190px] items-center gap-3 text-[11px] text-[#929ca1]">
            <span>Confidence</span>

            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#222d36]">
                <div className="h-full w-[92%] rounded-full bg-[#4fc96c]" />
            </div>

            <strong className="text-[#dce4df]">
                92%
            </strong>
        </div>
    );
}

export default ConfidenceBar;