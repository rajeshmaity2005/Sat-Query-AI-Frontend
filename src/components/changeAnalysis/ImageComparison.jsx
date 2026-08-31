// src/components/changeAnalysis/ImageComparison.jsx

import SatelliteImage from "./SatelliteImage";
import ChangeDetectionImage from "./ChangeDetectionImage";

function ImageComparison() {
    return (
        <div className="grid gap-3 px-4 md:grid-cols-3">
            <SatelliteImage position="first" />

            <SatelliteImage position="second" />

            <ChangeDetectionImage />
        </div>
    );
}

export default ImageComparison;