// src/components/dataInfo/DataInformation.jsx

import Card from "../common/Card";
import DataInfoItem from "./DataInfoItem";

const data = [
    {
        label: "Resolution",
        value: "0.5m/pixel",
    },
    {
        label: "EPSG",
        value: "32643 (UTM Zone 43N)",
    },
    {
        label: "Cloud Cover",
        value: "2.1%",
    },
    {
        label: "Quality",
        value: "Excellent",
        status: true,
    },
    {
        label: "Sensor",
        value: "Sentinel-2",
    },
];

function DataInformation() {
    return (
        <Card className="p-4">
            <div className="mb-4">
                <h2 className="text-sm font-semibold text-white">
                    Data Information
                </h2>

                <p className="mt-1 text-[11px] text-[#758189]">
                    Metadata for selected satellite imagery
                </p>
            </div>

            <div className="divide-y divide-[#1b2630]">
                {data.map((item) => (
                    <DataInfoItem
                        key={item.label}
                        {...item}
                    />
                ))}
            </div>
        </Card>
    );
}

export default DataInformation;