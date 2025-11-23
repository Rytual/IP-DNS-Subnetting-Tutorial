import React from 'react';
import { Module } from '../types';
import { NetworkBasic } from './visualizations/NetworkBasic';
import { IPBinary } from './visualizations/IPBinary';
import { SubnetCalc } from './visualizations/SubnetCalc';
import { DNSFlow } from './visualizations/DNSFlow';
import { SwitchMac } from './visualizations/SwitchMac';

interface ModuleViewProps {
  module: Module;
}

const VisualContainer = ({ type }: { type: string }) => {
    switch(type) {
        case 'network-basic': return <NetworkBasic />;
        case 'ip-binary': return <IPBinary />;
        case 'subnet-calc': return <SubnetCalc />;
        case 'dns-flow': return <DNSFlow />;
        case 'switch-mac': return <SwitchMac />;
        default: return <div className="text-slate-500 text-center p-10">No Visualization Available</div>;
    }
}

export const ModuleView: React.FC<ModuleViewProps> = ({ module }) => {
  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">{module.title}</h1>
        <p className="text-slate-400 text-lg">{module.description}</p>
      </header>

      <div className="space-y-16">
        {module.sections.map((section) => (
            <section key={section.id} className="group">
                <div className="flex flex-col xl:flex-row gap-8 items-start">
                    <div className="xl:w-1/2 prose prose-invert prose-lg max-w-none">
                        <h2 className="text-2xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
                            <span className="w-2 h-8 bg-blue-500 rounded-full inline-block"></span>
                            {section.title}
                        </h2>
                        <div className="text-slate-300 leading-relaxed whitespace-pre-line">
                            {section.content}
                        </div>
                    </div>
                    
                    <div className="xl:w-1/2 w-full sticky top-8">
                        {section.visualType !== 'none' && (
                            <div className="rounded-xl overflow-hidden shadow-2xl shadow-black/50 border border-slate-700/50 bg-slate-800/20 backdrop-blur-sm">
                                <VisualContainer type={section.visualType} />
                            </div>
                        )}
                    </div>
                </div>
            </section>
        ))}
      </div>
    </div>
  );
};
