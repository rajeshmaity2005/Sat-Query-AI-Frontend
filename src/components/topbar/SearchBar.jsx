// src/components/topbar/SearchBar.jsx

import {
    Search,
} from "lucide-react";

function SearchBar() {
    return (
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-[#202b35] bg-[#0d141d] px-3 py-2.5">
            <Search
                size={18}
                className="shrink-0 text-[#69757d]"
            />

            <input
                type="text"
                placeholder="Ask anything about your satellite data..."
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-[#707b83]"
            />

            <span className="hidden rounded border border-[#202b35] px-2 py-0.5 text-[10px] text-[#6e7980] sm:block">
                Ctrl /
            </span>
        </div>
    );
}

export default SearchBar;