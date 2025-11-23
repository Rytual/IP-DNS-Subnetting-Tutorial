import React, { useState } from 'react';
import { CURRICULUM } from './constants';
import { ModuleView } from './components/ModuleView';
import { ChatTutor } from './components/ChatTutor';
import { BookOpen, ChevronRight, Menu, X, Network } from 'lucide-react';

const App = () => {
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(true);

  const activeModule = CURRICULUM[activeModuleIndex];

  return (
    <div className="flex h-screen overflow-hidden bg-[#0f172a] text-slate-100 font-sans selection:bg-blue-500/30">
      
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 z-50">
          <div className="flex items-center gap-2 font-bold text-blue-500">
             <Network /> NetFoundations
          </div>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-300">
             <Menu />
          </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed md:relative z-40 h-full w-64 bg-slate-950 border-r border-slate-800 transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0 md:w-20 lg:w-64'}
      `}>
         <div className="h-16 flex items-center px-6 border-b border-slate-800">
             <div className="hidden lg:flex items-center gap-2 font-bold text-xl text-blue-500">
                <Network /> <span>NetFoundations</span>
             </div>
             <div className="hidden md:flex lg:hidden items-center justify-center w-full">
                <Network className="text-blue-500"/>
             </div>
         </div>
         
         <nav className="p-4 space-y-2">
            {CURRICULUM.map((mod, idx) => (
                <button
                    key={mod.id}
                    onClick={() => { setActiveModuleIndex(idx); setIsSidebarOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all group ${
                        idx === activeModuleIndex 
                        ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20 shadow-lg shadow-blue-500/5' 
                        : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                    }`}
                >
                    <div className={`flex items-center justify-center w-8 h-8 rounded-md text-xs font-bold font-mono transition-colors ${
                        idx === activeModuleIndex ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-500 group-hover:bg-slate-700'
                    }`}>
                        {idx + 1}
                    </div>
                    <div className="text-left hidden lg:block">
                        <div className="text-sm font-medium leading-tight">{mod.title}</div>
                    </div>
                </button>
            ))}
         </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col md:flex-row relative overflow-hidden pt-16 md:pt-0">
          
          {/* Scrollable Lesson Content */}
          <div className="flex-1 overflow-y-auto scrollbar-hide bg-[#0b1221]">
             <ModuleView module={activeModule} />
             
             {/* Navigation Footer */}
             <div className="max-w-5xl mx-auto px-6 pb-20 pt-10 flex justify-between">
                 <button 
                    disabled={activeModuleIndex === 0}
                    onClick={() => setActiveModuleIndex(i => i - 1)}
                    className="px-6 py-3 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 disabled:opacity-30 transition"
                 >
                    Previous Module
                 </button>
                 <button 
                    disabled={activeModuleIndex === CURRICULUM.length - 1}
                    onClick={() => setActiveModuleIndex(i => i + 1)}
                    className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/20 disabled:opacity-30 transition"
                 >
                    Next Lesson <ChevronRight size={18} />
                 </button>
             </div>
          </div>

          {/* Collapsible Chat Sidebar (Right) */}
          <div className={`
             fixed right-0 top-16 md:top-0 bottom-0 w-80 bg-slate-900 border-l border-slate-800 z-30 transform transition-transform duration-300
             ${isChatOpen ? 'translate-x-0' : 'translate-x-full'}
             md:relative md:translate-x-0 md:w-80 lg:w-96 shadow-2xl md:shadow-none
          `}>
             <button 
                onClick={() => setIsChatOpen(!isChatOpen)}
                className="absolute -left-10 top-4 bg-slate-800 p-2 rounded-l-lg border-y border-l border-slate-700 md:hidden text-blue-400"
             >
                {isChatOpen ? <X size={20} /> : <BookOpen size={20} />}
             </button>
             
             <ChatTutor 
                key={activeModule.id} // Reset chat on module change
                currentModule={activeModule.id} 
                contextText={`Title: ${activeModule.title}. Description: ${activeModule.description}. Content Sample: ${activeModule.sections[0].content}`}
             />
          </div>
      </main>

    </div>
  );
};

export default App;
