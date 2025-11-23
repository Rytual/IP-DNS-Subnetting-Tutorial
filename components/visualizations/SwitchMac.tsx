import React, { useState } from 'react';
import { Laptop, Box, ArrowRight } from 'lucide-react';

export const SwitchMac = () => {
    const [macTable, setMacTable] = useState<Record<number, string>>({});
    const [animating, setAnimating] = useState(false);
    const [currentPath, setCurrentPath] = useState<string | null>(null);

    const devices = [
        { port: 1, ip: '10.0.0.1', mac: 'AA:AA:AA:AA:AA:AA' },
        { port: 2, ip: '10.0.0.2', mac: 'BB:BB:BB:BB:BB:BB' },
        { port: 3, ip: '10.0.0.3', mac: 'CC:CC:CC:CC:CC:CC' },
    ];

    const sendFrame = (fromDevice: any, toDevice: any) => {
        if(animating) return;
        setAnimating(true);
        setCurrentPath(`${fromDevice.port}->SW`);

        // Step 1: Arrive at Switch
        setTimeout(() => {
            setMacTable(prev => ({...prev, [fromDevice.port]: fromDevice.mac }));
            
            // Step 2: Flood or Unicast?
            const knownDest = Object.values(macTable).includes(toDevice.mac);
            
            setCurrentPath(knownDest ? `SW->${toDevice.port}` : `SW->FLOOD`);

            setTimeout(() => {
                setAnimating(false);
                setCurrentPath(null);
            }, 1500);

        }, 1000);
    };

    return (
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
             <h3 className="text-slate-400 text-xs font-mono uppercase mb-4">Layer 2 Switching Logic</h3>

             <div className="grid grid-cols-3 gap-4 mb-8">
                 {devices.map(d => (
                     <div key={d.port} className="flex flex-col items-center">
                         <button 
                            disabled={animating}
                            onClick={() => sendFrame(d, devices[(d.port % 3)])}
                            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-600 transition disabled:opacity-50"
                         >
                             <Laptop size={24} className="text-blue-400 mb-2" />
                             <div className="text-[10px] text-slate-400 font-mono">{d.mac}</div>
                             <div className="text-[10px] text-slate-500">Port {d.port}</div>
                         </button>
                         <div className="mt-2 text-xs text-blue-500 cursor-pointer" onClick={() => sendFrame(d, devices[(d.port % 3)])}>Send Frame</div>
                     </div>
                 ))}
             </div>

             <div className="flex justify-center mb-8 relative">
                 <div className="w-32 h-32 bg-slate-800 rounded flex flex-col items-center justify-center border-2 border-slate-600 relative z-10">
                     <Box size={40} className="text-green-500 mb-2" />
                     <span className="text-xs font-bold">SWITCH</span>
                     {currentPath && (
                         <div className="absolute -top-10 bg-yellow-500 text-black text-[10px] px-2 py-1 rounded font-bold animate-bounce">
                             {currentPath.includes('FLOOD') ? 'FLOODING!' : 'UNICASTING'}
                         </div>
                     )}
                 </div>
             </div>

             <div className="bg-black/50 p-4 rounded border border-slate-700">
                 <h4 className="text-xs text-slate-400 mb-2 uppercase border-b border-slate-700 pb-2">MAC Address Table (CAM)</h4>
                 <div className="grid grid-cols-2 text-xs font-mono text-slate-500 mb-1">
                     <span>Port</span>
                     <span>MAC Address</span>
                 </div>
                 {Object.entries(macTable).length === 0 ? (
                     <div className="text-center text-xs text-slate-600 py-4">Table is empty. Send packets to learn.</div>
                 ) : (
                     Object.entries(macTable).map(([port, mac]) => (
                         <div key={port} className="grid grid-cols-2 text-xs font-mono text-green-400 py-1 border-b border-slate-800">
                             <span>Port {port}</span>
                             <span>{mac}</span>
                         </div>
                     ))
                 )}
             </div>
        </div>
    );
};
