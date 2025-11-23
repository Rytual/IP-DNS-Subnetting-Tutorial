import React, { useState } from 'react';

export const SubnetCalc = () => {
  const [cidr, setCidr] = useState(24);
  const ip = "192.168.1.0";

  const calculateSubnet = (cidr: number) => {
    const hosts = Math.pow(2, 32 - cidr) - 2;
    const subnets = Math.pow(2, cidr - 24); // Assuming class C base for analogy
    
    // Calculate Mask
    let maskBinary = "";
    for(let i=0; i<32; i++) {
        maskBinary += i < cidr ? "1" : "0";
    }
    const maskOctets = [];
    for(let i=0; i<32; i+=8) {
        maskOctets.push(parseInt(maskBinary.substring(i, i+8), 2));
    }

    return { hosts, mask: maskOctets.join('.'), maskBinary };
  };

  const { hosts, mask, maskBinary } = calculateSubnet(cidr);

  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
        <h3 className="text-slate-400 text-xs font-mono uppercase mb-4">Subnet Slider</h3>
        
        <div className="mb-8 px-4">
            <input 
                type="range" 
                min="8" 
                max="30" 
                value={cidr} 
                onChange={(e) => setCidr(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between mt-2 text-slate-400 text-xs">
                <span>/8 (Huge)</span>
                <span>/24 (Standard)</span>
                <span>/30 (Tiny)</span>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800 p-4 rounded-lg border-l-4 border-blue-500">
                <div className="text-slate-400 text-xs mb-1">Current CIDR</div>
                <div className="text-3xl font-bold text-white mb-2">/{cidr}</div>
                <div className="text-slate-400 text-xs mb-1">Subnet Mask</div>
                <div className="text-xl font-mono text-blue-300">{mask}</div>
            </div>

            <div className="bg-slate-800 p-4 rounded-lg border-l-4 border-green-500">
                <div className="text-slate-400 text-xs mb-1">Total Usable Hosts</div>
                <div className="text-3xl font-bold text-white mb-2">{hosts.toLocaleString()}</div>
                <div className="text-xs text-slate-500">Devices allowed on this network</div>
            </div>
        </div>

        <div className="mt-6 p-4 bg-black/40 rounded border border-slate-700 overflow-x-auto">
             <div className="text-xs text-slate-500 mb-2">Network vs Host Portion (Binary Mask)</div>
             <div className="flex font-mono text-sm tracking-widest">
                {maskBinary.split('').map((bit, idx) => (
                    <React.Fragment key={idx}>
                        <span className={`${bit === '1' ? 'text-blue-500' : 'text-green-500'}`}>{bit}</span>
                        {(idx + 1) % 8 === 0 && idx !== 31 && <span className="text-slate-600 mx-1">.</span>}
                    </React.Fragment>
                ))}
             </div>
             <div className="flex mt-1 text-[10px] justify-between text-slate-600">
                 <span className="text-blue-500">Network Bits (1)</span>
                 <span className="text-green-500">Host Bits (0)</span>
             </div>
        </div>
    </div>
  );
};
