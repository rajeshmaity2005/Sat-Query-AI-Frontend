// src/components/common/Dropdown.jsx

function Dropdown({
    value,
    options,
    onChange,
    className = "",
}) {
    return (
        <select
            value={value}
            onChange={(event) =>
                onChange(event.target.value)
            }
            className={`rounded-lg border border-[#252f39] bg-[#111821] px-3 py-2 text-sm text-[#e6ece8] outline-none focus:border-[#4bcf6c] ${className}`}
        >
            {options.map((option) => (
                <option
                    key={option}
                    value={option}
                >
                    {option}
                </option>
            ))}
        </select>
    );
}

export default Dropdown;