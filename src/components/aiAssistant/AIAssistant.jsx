// src/components/aiAssistant/AIAssistant.jsx

import {
    Bot,
    Send,
    Wifi,
} from "lucide-react";

import ChatMessage from "./ChatMessage";
import SuggestedQuestions from "./SuggestedQuestions";

import { useDashboard } from "../../context/DashboardContext";
import { useState } from "react";

function AIAssistant() {
    const {
        chatMessages,
        addChatMessage,
    } = useDashboard();

    const [message, setMessage] =
        useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (!message.trim()) return;

        addChatMessage(message);

        setMessage("");
    }

    return (
        <div className="flex h-full flex-col">
            <div className="border-b border-[#1b2630] p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#173d28] text-[#5ddd78]">
                            <Bot size={19} />
                        </div>

                        <div>
                            <h2 className="text-sm font-semibold text-white">
                                AI Assistant
                            </h2>

                            <div className="mt-1 flex items-center gap-1.5">
                                <Wifi
                                    size={10}
                                    className="text-[#5ddd78]"
                                />

                                <span className="text-[9px] text-[#5ddd78]">
                                    Online
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3">
                <div className="space-y-3">
                    {chatMessages.map((item) => (
                        <ChatMessage
                            key={item.id}
                            type={item.type}
                            message={item.message}
                            time={item.time}
                        />
                    ))}

                    <SuggestedQuestions />
                </div>
            </div>

            <form
                onSubmit={handleSubmit}
                className="border-t border-[#1b2630] p-3"
            >
                <div className="flex items-center gap-2 rounded-lg border border-[#25313b] bg-[#101720] px-3 py-2">
                    <input
                        type="text"
                        value={message}
                        onChange={(event) =>
                            setMessage(
                                event.target.value
                            )
                        }
                        placeholder="Ask follow-up question..."
                        className="min-w-0 flex-1 bg-transparent text-xs text-white outline-none placeholder:text-[#68747b]"
                    />

                    <button
                        type="submit"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#4bcf6c] text-[#061009] transition hover:bg-[#61df80]"
                    >
                        <Send size={14} />
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AIAssistant;