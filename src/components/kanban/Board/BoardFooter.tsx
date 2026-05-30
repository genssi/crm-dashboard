import React from "react";
import {
    SECURITY_PROTOCOLS,
    API_CURL_EXAMPLE,
    INFRASTRUCTURE_SYSTEMS,
} from "../../../constants/footerData";

interface BoardFooterProps {
    activeModalTab: "security" | "api" | "infrastructure" | null;
    setActiveModalTab: (
        tab: "security" | "api" | "infrastructure" | null,
    ) => void;
    darkMode: boolean;
}

export const BoardFooter: React.FC<BoardFooterProps> = ({
    activeModalTab,
    setActiveModalTab,
    darkMode,
}) => {
    return (
        <>
            {activeModalTab && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div
                        className={`w-full max-w-lg rounded-2xl border p-6 shadow-xl flex flex-col gap-4 ${darkMode ? "bg-[#111c2e] border-gray-800 text-gray-100" : "bg-white border-gray-200 text-gray-900"}`}
                    >
                        <div className="flex items-center justify-between border-b pb-3 border-gray-500/10">
                            <h3 className="font-bold text-sm uppercase tracking-wider text-indigo-500">
                                {activeModalTab === "security" &&
                                    "Security Protocols"}
                                {activeModalTab === "api" &&
                                    "CoreCRM Rest API docs"}
                                {activeModalTab === "infrastructure" &&
                                    "Infrastructure Status"}
                            </h3>
                            <button
                                onClick={() => setActiveModalTab(null)}
                                className="text-gray-400 hover:text-gray-500 text-sm font-bold"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="text-xs sm:text-sm space-y-3 font-medium">
                            {activeModalTab === "security" && (
                                <div className="space-y-2 text-gray-400">
                                    {SECURITY_PROTOCOLS.map((text, i) => (
                                        <p key={i}>• {text}</p>
                                    ))}
                                </div>
                            )}

                            {activeModalTab === "api" && (
                                <div className="space-y-2">
                                    <p className="text-gray-400">
                                        Пример REST-запроса:
                                    </p>
                                    <pre className="p-3 bg-black/30 rounded-xl font-mono text-[11px] text-emerald-400 overflow-x-auto border border-gray-800/40">
                                        {API_CURL_EXAMPLE}
                                    </pre>
                                </div>
                            )}

                            {activeModalTab === "infrastructure" && (
                                <div className="space-y-3">
                                    {INFRASTRUCTURE_SYSTEMS.map((sys, idx) => (
                                        <div
                                            key={idx}
                                            className={`flex items-center justify-between p-2.5 rounded-xl border ${darkMode ? "bg-black/20 border-gray-800" : "bg-gray-50 border-gray-100"}`}
                                        >
                                            <div>
                                                <p
                                                    className={`font-semibold text-xs sm:text-sm ${darkMode ? "text-gray-200" : "text-gray-800"}`}
                                                >
                                                    {sys.name}
                                                </p>
                                                <p className="text-[10px] text-gray-400 font-mono">
                                                    {sys.region}
                                                </p>
                                            </div>
                                            <span className="text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                                                {sys.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="flex justify-end pt-2 border-t border-gray-500/10">
                            <button
                                onClick={() => setActiveModalTab(null)}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-semibold"
                            >
                                Закрыть
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <footer
                className={`w-full mt-12 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium transition-colors duration-200 pb-4 ${darkMode ? "border-gray-800 text-gray-500" : "border-gray-200 text-gray-400"}`}
            >
                <div className="flex items-center gap-4">
                    <span>© 2026 CoreCRM Inc.</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-emerald-500 font-semibold">
                        Enterprise SLA 99.9%
                    </span>
                </div>
                <div className="flex items-center gap-6 flex-wrap justify-center">
                    <span
                        onClick={() => setActiveModalTab("security")}
                        className="hover:text-indigo-500 cursor-pointer transition-colors active:scale-95"
                    >
                        Security Protocols
                    </span>
                    <span
                        onClick={() => setActiveModalTab("api")}
                        className="hover:text-indigo-500 cursor-pointer transition-colors active:scale-95"
                    >
                        API Docs
                    </span>
                    <span
                        onClick={() => setActiveModalTab("infrastructure")}
                        className="hover:text-indigo-500 cursor-pointer transition-colors active:scale-95"
                    >
                        Infrastructure
                    </span>
                </div>
            </footer>
        </>
    );
};
