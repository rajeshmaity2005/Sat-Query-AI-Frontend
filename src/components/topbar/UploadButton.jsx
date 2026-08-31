// src/components/topbar/UploadButton.jsx

import {
    Plus,
    Upload,
} from "lucide-react";

import { useDashboard } from "../../context/DashboardContext";

function UploadButton() {
    const {
        handleUpload,
        uploadedFile,
    } = useDashboard();

    function handleFileChange(event) {
        const file = event.target.files?.[0];

        if (file) {
            handleUpload(file);
        }
    }

    return (
        <label className="hidden shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-[#4bcf6c] bg-[#4bcf6c] px-4 py-2.5 text-sm font-medium text-[#061009] transition hover:bg-[#61df80] sm:flex">
            {uploadedFile ? (
                <Upload size={17} />
            ) : (
                <Plus size={18} />
            )}

            <span>
                {uploadedFile
                    ? "Data Uploaded"
                    : "Upload Data"}
            </span>

            <input
                type="file"
                accept="image/*,.tif,.tiff"
                onChange={handleFileChange}
                className="hidden"
            />
        </label>
    );
}

export default UploadButton;