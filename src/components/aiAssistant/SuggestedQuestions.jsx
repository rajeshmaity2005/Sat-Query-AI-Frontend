// src/components/aiAssistant/SuggestedQuestions.jsx

import {
    MessageSquare,
} from "lucide-react";

import { useDashboard } from "../../context/DashboardContext";

const questions = [
    "Show me only the new buildings",
    "How has vegetation changed?",
    "Compare optical and SAR view",
    "Generate change statistics",
];

function SuggestedQuestions() {
    const {
        selectSuggestedQuestion,
    } = useDashboard();

    return (
        <div className="mt-5">
            <p className="mb-2 text-[10px] font-medium text-[#758189]">
                Suggested Questions
            </p>

            <div className="space-y-1.5">
                {questions.map((question) => (
                    <button
                        key={question}
                        onClick={() =>
                            selectSuggestedQuestion(
                                question
                            )
                        }
                        className="flex w-full items-center gap-2 rounded-md border border-[#202b35] bg-[#101720] px-2.5 py-2.5 text-left text-[10px] text-[#929da2] transition hover:border-[#35434e] hover:bg-[#151e28] hover:text-white"
                    >
                        <MessageSquare
                            size={12}
                            className="shrink-0"
                        />

                        <span>{question}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default SuggestedQuestions;