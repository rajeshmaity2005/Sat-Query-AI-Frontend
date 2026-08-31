// src/components/aiAssistant/ChatMessage.jsx

function ChatMessage({
    type,
    message,
    time,
}) {
    const isUser = type === "user";

    return (
        <div
            className={`flex ${
                isUser
                    ? "justify-end"
                    : "justify-start"
            }`}
        >
            <div
                className={`max-w-[90%] rounded-lg px-3 py-2.5 ${
                    isUser
                        ? "bg-[#23452f]"
                        : "border border-[#202b35] bg-[#111923]"
                }`}
            >
                {!isUser && (
                    <p className="mb-1.5 text-[10px] font-semibold text-[#5ddd78]">
                        SatQuery AI
                    </p>
                )}

                <p
                    className={`text-[11px] leading-5 ${
                        isUser
                            ? "text-[#d8f2dd]"
                            : "text-[#aeb7bb]"
                    }`}
                >
                    {message}
                </p>

                {time && (
                    <p
                        className={`mt-1 text-[8px] ${
                            isUser
                                ? "text-[#7fa989]"
                                : "text-[#657078]"
                        }`}
                    >
                        {time}
                    </p>
                )}
            </div>
        </div>
    );
}

export default ChatMessage;