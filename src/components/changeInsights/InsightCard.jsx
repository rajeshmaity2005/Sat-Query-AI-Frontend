// src/components/changeInsights/InsightCard.jsx

function InsightCard({
    title,
    value,
    amount,
    icon,
    type,
}) {
    const styles = {
        red: {
            border: "border-[#3d272b]",
            value: "text-[#e96568]",
            icon: "text-[#e96568]",
        },

        green: {
            border: "border-[#24412d]",
            value: "text-[#58d774]",
            icon: "text-[#58d774]",
        },

        blue: {
            border: "border-[#263b4b]",
            value: "text-[#51b4e8]",
            icon: "text-[#51b4e8]",
        },

        yellow: {
            border: "border-[#443b26]",
            value: "text-[#e5b94e]",
            icon: "text-[#e5b94e]",
        },
    };

    const style =
        styles[type] || styles.green;

    return (
        <div
            className={`relative rounded-lg border bg-[#101720] p-3 ${style.border}`}
        >
            <p className="text-[10px] text-[#7f8a91]">
                {title}
            </p>

            <p
                className={`mt-2 text-lg font-semibold ${style.value}`}
            >
                {value}
            </p>

            <p className="mt-1 text-[10px] text-[#727d84]">
                {amount}
            </p>

            <span
                className={`absolute bottom-3 right-3 text-xl ${style.icon}`}
            >
                {icon}
            </span>
        </div>
    );
}

export default InsightCard;