import { Board } from "./components/kanban/Board";
import { useTaskStore } from "./store/useTaskStore";

function App() {
    const { darkMode, toggleDarkMode } = useTaskStore();

    return (
        <div
            className={`min-h-screen text-gray-900 antialiased selection:bg-indigo-500/30 transition-colors duration-200 ${
                darkMode ? "bg-[#0b0f19] text-gray-100" : "bg-[#F8FAFC]"
            }`}
        >
            <header
                className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
                    darkMode
                        ? "bg-[#111c2e] border-gray-800"
                        : "bg-white border-gray-200/80"
                }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 shrink-0 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-md shadow-indigo-500/20">
                            C
                        </div>
                        <span
                            className={`font-bold tracking-tight text-sm sm:text-base truncate ${darkMode ? "text-white" : "text-gray-900"}`}
                        >
                            CoreCRM
                        </span>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                        <button
                            onClick={toggleDarkMode}
                            className={`p-2 rounded-xl transition-colors ${
                                darkMode
                                    ? "bg-gray-800 text-gray-400 hover:bg-gray-700"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                        >
                            {darkMode ? (
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                                    />
                                </svg>
                            )}
                        </button>
                        <span
                            className={`inline-flex items-center gap-1.5 px-2 py-2 sm:px-2.5 sm:py-1 rounded-full text-xs font-semibold border ${
                                darkMode
                                    ? "bg-emerald-950/30 text-emerald-400 border-emerald-800/50"
                                    : "bg-emerald-50 text-emerald-700 border-emerald-200"
                            }`}
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                Production Ready
                        </span>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
                <Board />
            </main>
        </div>
    );
}

export default App;
