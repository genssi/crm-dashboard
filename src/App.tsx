import { Board } from "./components/kanban/Board";

function App() {
    return (
        <div className="min-h-screen bg-[#F8FAFC] text-gray-900 antialiased selection:bg-indigo-500/30">
            {/* Навигационная панель Enterprise-уровня */}
            <header className="bg-white border-b border-gray-200/80 sticky top-0 z-50 backdrop-blur-md bg-white/80">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-md shadow-indigo-500/20">
                            C
                        </div>
                        <span className="font-bold tracking-tight text-gray-900 text-base">
                            CoreCRM System
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Production Ready
                        </span>
                    </div>
                </div>
            </header>

            {/* Основной контент */}
            <main className="max-w-7xl mx-auto px-6 py-10">
                <Board />
            </main>
        </div>
    );
}

export default App;
