// src/components/common/Card.jsx

function Card({
    children,
    className = "",
    ...props
}) {
    return (
        <section
            className={`rounded-xl border border-[#1b2630] bg-[#0d131c] ${className}`}
            {...props}
        >
            {children}
        </section>
    );
}

export default Card;