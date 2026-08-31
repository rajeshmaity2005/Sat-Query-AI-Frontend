// src/components/common/Button.jsx

function Button({
    children,
    variant = "default",
    className = "",
    ...props
}) {
    const variants = {
        default:
            "border-[#26313b] bg-[#111923] text-white hover:bg-[#17212c]",

        ghost:
            "border-transparent bg-transparent text-white hover:bg-[#131b24]",

        green:
            "border-[#4bcf6c] bg-[#4bcf6c] text-[#061009] hover:bg-[#61df80]",

        danger:
            "border-[#5a3032] bg-[#211416] text-[#ef7376] hover:bg-[#2a181a]",
    };

    return (
        <button
            className={`inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;