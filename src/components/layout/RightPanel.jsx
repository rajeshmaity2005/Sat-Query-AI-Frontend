// src/components/layout/RightPanel.jsx

import AIAssistant from "../aiAssistant/AIAssistant";

function RightPanel() {
    return (
        <aside className="fixed right-0 top-0 hidden h-screen w-[320px] border-l border-[#1b2530] bg-[#0a1018] 2xl:block">
            <AIAssistant />
        </aside>
    );
}

export default RightPanel;