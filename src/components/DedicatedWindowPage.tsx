import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ProposalWindow, THEME_STYLES } from '../data/proposals';
import { ProposalSimulator } from './ProposalSimulators';
import { WindowIcon } from './WindowIcon';

interface DedicatedWindowPageProps {
  item: ProposalWindow;
  onBack: () => void;
  onNavigate: (direction: -1 | 1) => void;
}

export const DedicatedWindowPage: React.FC<DedicatedWindowPageProps> = ({
  item,
  onBack,
  onNavigate,
}) => {
  const styles = THEME_STYLES[item.theme];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Window Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a ventanas</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-sm font-medium text-slate-600 truncate">
            <span className="font-mono tabular-nums text-slate-400">
              {String(item.id).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-900 font-semibold truncate">{item.title}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate(-1)}
              aria-label="Ventana anterior"
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Anterior</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(1)}
              aria-label="Siguiente ventana"
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="hidden sm:inline">Siguiente</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Dedicated Business Page Content */}
      <main className="flex-1 max-w-[1160px] w-full mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-6">
        {/* Colored Business Banner */}
        <section
          className={`${styles.pageHeaderBg} text-white rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6`}
        >
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-xs flex items-center justify-center shrink-0">
              <WindowIcon id={item.id} className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xs font-medium text-white/80">
                Ventana {String(item.id).padStart(2, '0')} · {item.category}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">
                {item.title}
              </h1>
              <p className="text-sm text-white/90 mt-1">{item.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="self-start sm:self-center px-4 py-2 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cambiar de ventana
          </button>
        </section>

        {/* Interactive Workspace */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          <ProposalSimulator key={item.id} proposalId={item.id} />
        </section>
      </main>
    </div>
  );
};
