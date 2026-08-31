// src/context/DashboardContext.jsx

import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

const DashboardContext = createContext(null);

function DashboardProvider({ children }) {
    const [theme, setTheme] = useState("dark");

    const [analysisType, setAnalysisType] = useState("NDVI");

    const [mobileSidebarOpen, setMobileSidebarOpen] =
        useState(false);

    const [selectedTool, setSelectedTool] = useState(null);

    const [activeNavigation, setActiveNavigation] =
        useState("Dashboard");

    const [image1Date, setImage1Date] =
        useState("15 May 2023");

    const [image2Date, setImage2Date] =
        useState("20 May 2025");

    const [image1Type, setImage1Type] =
        useState("Optical");

    const [image2Type, setImage2Type] =
        useState("Optical");

    const [changeDetectionType, setChangeDetectionType] =
        useState("AI Analysis");

    const [uploadedFile, setUploadedFile] =
        useState(null);

    const [chatMessages, setChatMessages] = useState([
        {
            id: 1,
            type: "user",
            message:
                "What major changes have occurred between these two images?",
            time: "11:47 AM",
        },
        {
            id: 2,
            type: "ai",
            message:
                "Major changes detected: significant built-up expansion in the central region, new road infrastructure, and vegetation reduction in the southern area.",
            time: "11:48 AM",
        },
    ]);

    useEffect(() => {
        document.documentElement.classList.toggle(
            "light",
            theme === "light"
        );
    }, [theme]);

    function toggleTheme() {
        setTheme((currentTheme) =>
            currentTheme === "dark" ? "light" : "dark"
        );
    }

    function swapImages() {
        setImage1Date((current) => image2Date);
        setImage2Date((current) => image1Date);

        setImage1Type((current) => image2Type);
        setImage2Type((current) => image1Type);
    }

    function handleUpload(file) {
        if (!file) return;

        setUploadedFile(file);
    }

    function addChatMessage(message) {
        if (!message.trim()) return;

        setChatMessages((currentMessages) => [
            ...currentMessages,
            {
                id: Date.now(),
                type: "user",
                message: message.trim(),
                time: new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                }),
            },
            {
                id: Date.now() + 1,
                type: "ai",
                message:
                    "I've analyzed the selected satellite imagery. The detected changes are primarily related to built-up expansion, vegetation variation, and road development.",
                time: new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                }),
            },
        ]);
    }

    function selectSuggestedQuestion(question) {
        addChatMessage(question);
    }

    return (
        <DashboardContext.Provider
            value={{
                theme,
                setTheme,
                toggleTheme,

                analysisType,
                setAnalysisType,

                mobileSidebarOpen,
                setMobileSidebarOpen,

                selectedTool,
                setSelectedTool,

                activeNavigation,
                setActiveNavigation,

                image1Date,
                setImage1Date,

                image2Date,
                setImage2Date,

                image1Type,
                setImage1Type,

                image2Type,
                setImage2Type,

                changeDetectionType,
                setChangeDetectionType,

                uploadedFile,
                handleUpload,

                swapImages,

                chatMessages,
                addChatMessage,
                selectSuggestedQuestion,
            }}
        >
            {children}
        </DashboardContext.Provider>
    );
}

function useDashboard() {
    const context = useContext(DashboardContext);

    if (!context) {
        throw new Error(
            "useDashboard must be used inside DashboardProvider"
        );
    }

    return context;
}

export {
    DashboardProvider,
    useDashboard,
};