// src/components/common/IconButton.jsx

function IconButton({
    children,
    label,
    className = "",
    ...props
}) {
    return (
        <button
            aria-label={label}
            title={label}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#202b35] bg-[#101721] text-[#9ca7ad] transition hover:bg-[#18212b] hover:text-white ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}

export default IconButton;