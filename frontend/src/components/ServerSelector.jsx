import { useState, useEffect, useRef } from "react";

const BACKENDS = [
  { 
    id: "fastapi", 
    name: "FastAPI", 
    prefix: "/fastapi", 
    color: "from-teal-400 to-teal-600", 
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  { 
    id: "node", 
    name: "Node.js", 
    prefix: "/node", 
    color: "from-green-400 to-green-600", 
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    )
  },
  { 
    id: "django", 
    name: "Django", 
    prefix: "/django", 
    color: "from-emerald-600 to-emerald-800", 
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    )
  },
  { 
    id: "dotnet", 
    name: ".NET", 
    prefix: "/dotnet", 
    color: "from-purple-500 to-purple-700", 
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    )
  },
  { 
    id: "all", 
    name: "Round Robin", 
    prefix: "/all", 
    color: "from-blue-500 to-indigo-600", 
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    )
  },
];

export default function ServerSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [activePrefix, setActivePrefix] = useState("");
  const containerRef = useRef(null);

  useEffect(() => {
    const stored = localStorage.getItem("active_backend_prefix") || "/fastapi";
    setActivePrefix(stored);
    
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (prefix) => {
    setActivePrefix(prefix);
    localStorage.setItem("active_backend_prefix", prefix);
    setTimeout(() => setIsOpen(false), 300); // Close after selection
  };

  return (
    <div ref={containerRef} className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      {/* Sleek Hub Panel */}
      <div 
        className={`transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) transform origin-bottom-right mb-6 ${
          isOpen 
            ? "scale-100 opacity-100 translate-y-0 pointer-events-auto" 
            : "scale-90 opacity-0 translate-y-12 pointer-events-none"
        }`}
      >
        <div className="bg-gray-900/95 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden w-[calc(100vw-48px)] sm:w-80 max-h-[calc(100vh-120px)] flex flex-col">
          <div className="p-6 border-b border-white/5 flex-shrink-0">
            <h3 className="text-xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              Backend Infrastructure
            </h3>
            <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-semibold">
              Select Active Gateway
            </p>
          </div>

          <div className="p-3 flex flex-col gap-2 overflow-y-auto custom-scrollbar max-h-full">
            {BACKENDS.map((backend) => {
              const isActive = activePrefix === backend.prefix;
              return (
                <button 
                  key={backend.id}
                  onClick={() => handleSelect(backend.prefix)}
                  className={`group relative flex items-center p-4 rounded-2xl transition-all duration-300 w-full overflow-hidden flex-shrink-0 ${
                    isActive 
                      ? "bg-white/10 ring-1 ring-white/20" 
                      : "hover:bg-white/5"
                  }`}
                >
                  {/* Background Glow on Active */}
                  {isActive && (
                    <div className={`absolute inset-0 opacity-10 bg-gradient-to-r ${backend.color}`} />
                  )}

                  <div className={`relative flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${backend.color} text-white shadow-lg transform transition-transform group-hover:scale-110 duration-300`}>
                    {backend.icon}
                  </div>

                  <div className="ml-4 text-left relative z-10 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-bold truncate ${isActive ? "text-white" : "text-gray-300 group-hover:text-white"}`}>
                        {backend.name}
                      </span>
                      {isActive && (
                        <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-[10px] text-gray-500 font-mono tracking-tighter uppercase mt-0.5 truncate">
                      Route: {backend.prefix}
                    </p>
                  </div>

                  {isActive && (
                    <div className="ml-auto text-xs font-bold text-green-400/80 bg-green-400/10 px-2 py-1 rounded-md border border-green-400/20 flex-shrink-0">
                      Live
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="bg-white/5 p-4 flex justify-between items-center text-[10px] text-gray-500 uppercase tracking-widest flex-shrink-0">
            <span>System Status: Online</span>
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Modern Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`pointer-events-auto w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-2xl hover:shadow-blue-500/40 border border-white/20 group ${
          isOpen 
            ? "bg-gray-800 rotate-90" 
            : "bg-blue-600 hover:bg-blue-500"
        }`}
      >
        <div className="relative">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className={`h-8 w-8 text-white transition-all duration-500 ${isOpen ? "opacity-0 scale-50" : "opacity-100 scale-100"}`} 
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className={`absolute inset-0 h-8 w-8 text-white transition-all duration-500 ${isOpen ? "opacity-100 scale-100" : "opacity-0 scale-50"}`} 
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
      </button>
    </div>
  );
}
