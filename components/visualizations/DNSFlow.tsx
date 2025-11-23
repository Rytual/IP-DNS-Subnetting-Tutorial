import React, { useState } from 'react';
import { Globe, Server, Database, Search } from 'lucide-react';

export const DNSFlow = () => {
  const [step, setStep] = useState(0);
  const [log, setLog] = useState<string[]>([]);

  const steps = [
    { label: "Client asks Recursive Resolver: 'Where is google.com?'", target: 'resolver' },
    { label: "Resolver asks Root Server (.): 'Who handles .com?'", target: 'root' },
    { label: "Root Server replies: 'Check the .com TLD server.'", target: 'resolver-back' },
    { label: "Resolver asks TLD Server: 'Who handles google.com?'", target: 'tld' },
    { label: "TLD Server replies: 'Check Google's Authoritative NS.'", target: 'resolver-back-2' },
    { label: "Resolver asks Authoritative: 'What is the IP?'", target: 'auth' },
    { label: "Authoritative replies: 'It is 142.250.190.46'", target: 'final' }
  ];

  const nextStep = () => {
    if (step < steps.length) {
        setLog(prev => [...prev, steps[step].label]);
        setStep(prev => prev + 1);
    } else {
        setStep(0);
        setLog([]);
    }
  };

  const isActive = (s: number) => step === s + 1;

  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 min-h-[400px] flex flex-col">
       <h3 className="text-slate-400 text-xs font-mono uppercase mb-4">DNS Recursive Lookup</h3>
       
       <div className="flex-1 relative mb-6">
          {/* Nodes */}
          <div className="flex justify-between items-center h-full text-center">
              <div className={`flex flex-col items-center transition-all duration-500 ${step === 0 ? 'scale-110 opacity-100' : 'opacity-50'}`}>
                 <div className="p-3 bg-slate-700 rounded-full mb-2"><Globe className="text-blue-400"/></div>
                 <div className="text-xs">Your PC</div>
              </div>

              <div className={`flex flex-col items-center transition-all duration-500 ${step > 0 ? 'text-white' : 'text-slate-600'}`}>
                  <div className={`p-3 rounded-full mb-2 ${step > 0 ? 'bg-purple-600 shadow-lg shadow-purple-500/50' : 'bg-slate-800'}`}>
                      <Search />
                  </div>
                  <div className="text-xs">Resolver (ISP)</div>
              </div>

              <div className="flex flex-col gap-4">
                 <div className={`flex items-center gap-2 transition-all ${step === 2 || step === 3 ? 'text-yellow-400' : 'text-slate-700'}`}>
                    <Database size={16} /> <span className="text-xs">Root (.)</span>
                 </div>
                 <div className={`flex items-center gap-2 transition-all ${step === 4 || step === 5 ? 'text-green-400' : 'text-slate-700'}`}>
                    <Database size={16} /> <span className="text-xs">TLD (.com)</span>
                 </div>
                 <div className={`flex items-center gap-2 transition-all ${step === 6 || step === 7 ? 'text-red-400' : 'text-slate-700'}`}>
                    <Server size={16} /> <span className="text-xs">Authoritative</span>
                 </div>
              </div>
          </div>
       </div>

       <div className="h-32 bg-black/40 rounded border border-slate-800 p-2 overflow-y-auto font-mono text-xs mb-4 scrollbar-hide">
           {log.map((l, i) => (
               <div key={i} className="mb-1 text-green-400">{`> ${l}`}</div>
           ))}
           {step === steps.length && <div className="text-blue-400 font-bold mt-2">Resolution Complete. Result cached.</div>}
       </div>

       <button 
         onClick={nextStep}
         className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition"
       >
          {step === 0 ? 'Start Lookup' : step >= steps.length ? 'Reset' : 'Next Step'}
       </button>
    </div>
  );
};
