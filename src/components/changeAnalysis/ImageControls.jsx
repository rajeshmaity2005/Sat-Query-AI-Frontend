// src/components/changeAnalysis/ImageControls.jsx

import {
    Plus,
    Minus,
    Maximize2,
} from "lucide-react";

function ImageControls() {
    return (
        <div className="absolute right-2 top-2 flex flex-col overflow-hidden rounded border border-white/10 bg-black/40 text-white/80 backdrop-blur">
            <button className="flex h-7 w-7 items-center justify-center hover:bg-white/10">
                <Plus size={13} />
            </button>

            <button className="flex h-7 w-7 items-center justify-center border-t border-white/10 hover:bg-white/10">
                <Minus size={13} />
            </button>

            <button className="flex h-7 w-7 items-center justify-center border-t border-white/10 hover:bg-white/10">
                <Maximize2 size={12} />
            </button>
        </div>
    );
}

export default ImageControls;