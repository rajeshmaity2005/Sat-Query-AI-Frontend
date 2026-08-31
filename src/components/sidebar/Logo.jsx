// src/components/sidebar/Logo.jsx

import {
    Satellite,
} from "lucide-react";

function Logo() {
    return (
        <div className="mb-6 flex items-center gap-3 px-2 py-1">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173b28] text-[#55d977]">
                <Satellite size={23} />
            </div>

            <div>
                <h1 className="text-lg font-bold leading-tight text-white">
                    SatQuery AI
                </h1>

                <p className="mt-0.5 text-[8px] uppercase tracking-wider text-gray-500">
                    Understand Earth. Instantly.
                </p>
            </div>
        </div>
    );
}

export default Logo;