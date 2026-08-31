// src/pages/Dashboard.jsx

import { DashboardProvider } from "../context/DashboardContext";
import DashboardLayout from "../components/layout/DashboardLayout";
import ChangeAnalysis from "../components/changeAnalysis/ChangeAnalysis";
import ChangeSummary from "../components/changeSummary/ChangeSummary";
import ChangeInsights from "../components/changeInsights/ChangeInsights";
import AnalysisTools from "../components/analysisTools/AnalysisTools";
import DataInformation from "../components/dataInfo/DataInformation";

function DashboardContent() {
    return (
        <div className="space-y-4">
            <ChangeAnalysis />

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                <ChangeSummary />
                <ChangeInsights />
            </div>

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                <AnalysisTools />
                <DataInformation />
            </div>
        </div>
    );
}

function Dashboard() {
    return (
        <DashboardProvider>
            <DashboardLayout>
                <DashboardContent />
            </DashboardLayout>
        </DashboardProvider>
    );
}

export default Dashboard;