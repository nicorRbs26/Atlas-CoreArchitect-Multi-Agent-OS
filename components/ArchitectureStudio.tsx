'use client';

import { useState, useEffect } from 'react';
import mermaid from 'mermaid';
import { ArchitectureDiagram } from '@/lib/types';
import { Layers, Sparkles, Code, RefreshCw } from 'lucide-react';

interface ArchitectureStudioProps {
  diagrams: ArchitectureDiagram[];
}

export default function ArchitectureStudio({ diagrams }: ArchitectureStudioProps) {
  const [selectedDiagram, setSelectedDiagram] = useState<ArchitectureDiagram>(diagrams[0]);
  const [mermaidCode, setMermaidCode] = useState<string>(diagrams[0].mermaidCode);
  const [svgOutput, setSvgOutput] = useState<string>('');
  const [isRendering, setIsRendering] = useState<boolean>(false);
  const [renderError, setRenderError] = useState<string>('');

  const renderDiagram = async (codeToRender: string) => {
    setIsRendering(true);
    setRenderError('');
    try {
      const id = `mermaid-${Math.random().toString(36).substring(2, 9)}`;
      const { svg } = await mermaid.render(id, codeToRender);
      setSvgOutput(svg);
    } catch (err: any) {
      console.error('Mermaid render error:', err);
      setRenderError(err.message || 'Failed to render Mermaid diagram.');
    } finally {
      setIsRendering(false);
    }
  };

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'dark',
      securityLevel: 'loose',
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    renderDiagram(diagrams[0].mermaidCode);
  }, [diagrams]);

  const handleSelectDiagram = (diag: ArchitectureDiagram) => {
    setSelectedDiagram(diag);
    setMermaidCode(diag.mermaidCode);
    renderDiagram(diag.mermaidCode);
  };

  const handleManualRender = () => {
    renderDiagram(mermaidCode);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 pb-12">
      {/* Diagram List Sidebar */}
      <div className="lg:col-span-1 bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center justify-between mb-4 px-2">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>Architecture Specs</span>
          </h3>
          <span className="text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            {diagrams.length}
          </span>
        </div>

        <div className="space-y-2">
          {diagrams.map((diag) => {
            const isSelected = selectedDiagram.id === diag.id;
            return (
              <button
                key={diag.id}
                onClick={() => handleSelectDiagram(diag)}
                className={`w-full text-left p-3 rounded-xl transition-all border ${
                  isSelected
                    ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-600/20 border-cyan-500/40 text-white shadow-md'
                    : 'bg-slate-800/40 border-slate-700/50 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <h4 className="text-sm font-semibold truncate mb-1">{diag.title}</h4>
                <p className="text-xs text-slate-400 line-clamp-2">{diag.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Diagram Viewer & Mermaid Editor */}
      <div className="lg:col-span-3 space-y-6">
        {/* Rendered Canvas */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
            <div>
              <h2 className="text-lg font-bold text-white">{selectedDiagram.title}</h2>
              <p className="text-xs text-slate-400">{selectedDiagram.description}</p>
            </div>
            <button
              onClick={handleManualRender}
              disabled={isRendering}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-semibold hover:bg-cyan-500/30 transition-all"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRendering ? 'animate-spin' : ''}`} />
              <span>Refresh Diagram</span>
            </button>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 flex items-center justify-center min-h-[320px] overflow-auto">
            {renderError ? (
              <div className="text-rose-400 text-xs font-mono p-4 bg-rose-950/40 border border-rose-500/30 rounded-lg">
                Mermaid Syntax Error: {renderError}
              </div>
            ) : (
              <div dangerouslySetInnerHTML={{ __html: svgOutput }} className="w-full flex justify-center" />
            )}
          </div>
        </div>

        {/* Mermaid Code Editor */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Code className="w-4 h-4 text-cyan-400" />
              <span>Mermaid Source Code</span>
            </h3>
            <button
              onClick={handleManualRender}
              className="px-4 py-1.5 rounded-lg bg-cyan-500 text-white text-xs font-semibold hover:bg-cyan-400 transition-all shadow-md shadow-cyan-500/20"
            >
              Re-render Mermaid
            </button>
          </div>

          <textarea
            value={mermaidCode}
            onChange={(e) => setMermaidCode(e.target.value)}
            rows={8}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-cyan-300 focus:outline-none focus:border-cyan-500 leading-relaxed"
          />
        </div>
      </div>
    </div>
  );
}
