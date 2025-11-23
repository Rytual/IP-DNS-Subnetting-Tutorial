import React, { useEffect, useState } from 'react';
import { Laptop, Router, Box, Smartphone, Server } from 'lucide-react';

const Packet = ({ start, end, onFinish }: { start: { x: number, y: number }, end: { x: number, y: number }, onFinish: () => void }) => {
  const [pos, setPos] = useState(start);

  useEffect(() => {
    const duration = 1500;
    const startTime = performance.now();

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      setPos({
        x: start.x + (end.x - start.x) * progress,
        y: start.y + (end.y - start.y) * progress
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        onFinish();
      }
    };
    requestAnimationFrame(animate);
  }, [start, end, onFinish]);

  return (
    <div 
      className="absolute w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_rgba(250,204,21,0.8)] z-20"
      style={{ left: pos.x, top: pos.y, transform: 'translate(-50%, -50%)' }}
    />
  );
};

export const NetworkBasic = () => {
  const [packets, setPackets] = useState<{id: number, start: any, end: any}[]>([]);

  const nodes = {
    internet: { x: '50%', y: '10%' },
    router: { x: '50%', y: '30%' },
    switch: { x: '50%', y: '60%' },
    pc1: { x: '20%', y: '85%' },
    pc2: { x: '50%', y: '85%' },
    pc3: { x: '80%', y: '85%' },
  };

  const sendPacket = () => {
    // Determine start/end coordinates based on simple logic (PC -> Internet)
    // Simplified strictly for visual effect using hardcoded pixel approximations for a 400x400 box container
    // We will use percentages for CSS positioning but JS needs values for interpolation if not using CSS animations
    // Let's rely on CSS animations for lines, but React state for packets.
    // Actually, simple CSS keyframes are better for this than JS calculation for "Demo" purposes.
    
    const id = Date.now();
    setPackets(prev => [...prev, { id, start: {x: 50, y: 85}, end: {x: 50, y: 60} }]); // PC2 to Switch
  };

  return (
    <div className="relative w-full h-[400px] bg-slate-800 rounded-xl border border-slate-700 overflow-hidden flex flex-col items-center p-4">
      <h3 className="text-slate-400 text-xs font-mono uppercase mb-4 absolute top-2 left-4">Topology Map</h3>
      
      {/* Connections (SVG Lines) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-slate-600 stroke-2">
         {/* Internet to Router */}
         <line x1="50%" y1="15%" x2="50%" y2="28%" />
         {/* Router to Switch */}
         <line x1="50%" y1="36%" x2="50%" y2="58%" />
         {/* Switch to PCs */}
         <line x1="50%" y1="65%" x2="20%" y2="82%" />
         <line x1="50%" y1="65%" x2="50%" y2="82%" />
         <line x1="50%" y1="65%" x2="80%" y2="82%" />
      </svg>

      {/* Nodes */}
      <div className="absolute top-[5%] left-1/2 -translate-x-1/2 flex flex-col items-center">
        <div className="p-3 bg-blue-500/20 rounded-full text-blue-400 border border-blue-500/50">
           <Server size={32} />
        </div>
        <span className="text-xs text-blue-300 mt-1">Internet (WAN)</span>
      </div>

      <div className="absolute top-[28%] left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
        <div className="p-2 bg-purple-500/20 rounded-full text-purple-400 border border-purple-500/50">
           <Router size={28} />
        </div>
        <span className="text-xs text-purple-300 mt-1">Router (Gateway)</span>
        <span className="text-[10px] text-slate-500">192.168.1.1</span>
      </div>

      <div className="absolute top-[58%] left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
        <div className="p-2 bg-green-500/20 rounded-sm text-green-400 border border-green-500/50">
           <Box size={28} />
        </div>
        <span className="text-xs text-green-300 mt-1">Switch (LAN)</span>
      </div>

      <div className="absolute top-[82%] left-[20%] -translate-x-1/2 flex flex-col items-center">
        <Laptop size={24} className="text-slate-300" />
        <span className="text-[10px] text-slate-500">192.168.1.10</span>
      </div>
      <div className="absolute top-[82%] left-[50%] -translate-x-1/2 flex flex-col items-center">
        <Laptop size={24} className="text-slate-300" />
        <span className="text-[10px] text-slate-500">192.168.1.11</span>
      </div>
      <div className="absolute top-[82%] left-[80%] -translate-x-1/2 flex flex-col items-center">
        <Laptop size={24} className="text-slate-300" />
        <span className="text-[10px] text-slate-500">192.168.1.12</span>
      </div>

      {/* Interactive Controls */}
      <div className="absolute bottom-4 right-4 bg-slate-900/80 p-2 rounded border border-slate-700 backdrop-blur-sm">
        <button 
          onClick={sendPacket}
          className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white text-xs rounded transition"
        >
          Simulate Ping
        </button>
      </div>

      {/* Animated Packet Element (CSS Animation triggered by state) */}
      {packets.map(p => (
         <div 
            key={p.id}
            className="absolute w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_15px_rgba(250,204,21,1)] z-30 animate-ping-path"
            onAnimationEnd={() => setPackets(prev => prev.filter(Px => Px.id !== p.id))}
         />
      ))}
      <style>{`
        @keyframes pingPath {
            0% { top: 82%; left: 50%; opacity: 1; }
            40% { top: 60%; left: 50%; } /* Switch */
            60% { top: 30%; left: 50%; } /* Router */
            100% { top: 10%; left: 50%; opacity: 0; } /* Internet */
        }
        .animate-ping-path {
            animation: pingPath 2s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
};
