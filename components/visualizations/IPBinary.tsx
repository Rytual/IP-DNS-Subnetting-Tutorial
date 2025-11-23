import React, { useState } from 'react';

export const IPBinary = () => {
  const [ipParts, setIpParts] = useState([192, 168, 1, 10]);

  const toBinary = (num: number) => num.toString(2).padStart(8, '0');

  const handleChange = (index: number, val: string) => {
    const num = Math.min(255, Math.max(0, parseInt(val) || 0));
    const newParts = [...ipParts];
    newParts[index] = num;
    setIpParts(newParts);
  };

  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 font-mono">
        <h3 className="text-slate-400 text-xs font-mono uppercase mb-4">IPv4 to Binary Converter</h3>
        
        <div className="flex flex-col md:flex-row gap-4 items-center justify-center mb-8">
            {ipParts.map((part, idx) => (
                <div key={idx} className="flex flex-col items-center">
                    <input 
                        type="number" 
                        value={part}
                        onChange={(e) => handleChange(idx, e.target.value)}
                        className="w-16 h-12 text-center text-xl bg-slate-800 border border-slate-600 rounded text-white focus:border-blue-500 outline-none"
                    />
                    <span className="text-slate-600 mt-2 text-xs">Octet {idx + 1}</span>
                </div>
            ))}
        </div>

        <div className="space-y-2 bg-black/30 p-4 rounded-lg border border-slate-800/50">
            <div className="flex justify-between text-xs text-slate-500 px-2 mb-1">
                <span>128</span><span>64</span><span>32</span><span>16</span><span>8</span><span>4</span><span>2</span><span>1</span>
            </div>
            
            {ipParts.map((part, idx) => {
                const binary = toBinary(part);
                return (
                    <div key={idx} className="flex flex-col gap-1 mb-4">
                        <div className="flex justify-between items-center bg-slate-800/50 p-2 rounded">
                            <span className="text-blue-400 font-bold w-8">{part}</span>
                            <span className="text-slate-500 mx-2">=</span>
                            <div className="flex gap-1">
                                {binary.split('').map((bit, bIdx) => (
                                    <span 
                                        key={bIdx} 
                                        className={`w-6 h-8 flex items-center justify-center rounded text-sm ${bit === '1' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-slate-700/30 text-slate-600 border border-slate-700'}`}
                                    >
                                        {bit}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
        <p className="text-xs text-slate-400 mt-4 text-center">
            Computers only see the switches on the right (1s and 0s). We use the numbers on the left (Decimal) for convenience.
        </p>
    </div>
  );
};
