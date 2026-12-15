import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Search, Shuffle } from 'lucide-react';
import {
  PROPOSALS,
  ProposalCategory,
  ProposalWindow,
  THEME_STYLES,
} from './data/proposals';
import { DedicatedWindowPage } from './components/DedicatedWindowPage';
import { WindowIcon } from './components/WindowIcon';

type CategoryFilter = 'Todas' | ProposalCategory;

const CATEGORIES: CategoryFilter[] = [
  'Todas',
  'Reservas y Agenda',
  'Control de Inventario',
  'Registros y Seguimiento',
];

function getSlugFromHash(): string {
  return window.location.hash.replace(/^#/, '');
}

export default function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('Todas');
  const [activeSlug, setActiveSlug] = useState<string>(() => getSlugFromHash());

  useEffect(() => {
    const onHashChange = () => {
      setActiveSlug(getSlugFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openWindow = (slug: string) => {
    window.location.hash = slug;
    setActiveSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeWindow = () => {
    if (window.location.hash) {
      window.history.pushState('', document.title, window.location.pathname + window.location.search);
    }
    setActiveSlug('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeWindow: ProposalWindow | undefined = useMemo(
    () => PROPOSALS.find((p) => p.slug === activeSlug),
    [activeSlug]
  );

  const filteredWindows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return PROPOSALS.filter((item) => {
      const matchesCat = category === 'Todas' || item.category === category;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        String(item.id).padStart(2, '0').includes(query) ||
        item.title.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });
  }, [search, category]);

  const navigatePage = (direction: -1 | 1) => {
    if (!activeWindow) return;
    const idx = PROPOSALS.findIndex((p) => p.id === activeWindow.id);
    const nextIdx = (idx + direction + PROPOSALS.length) % PROPOSALS.length;
    openWindow(PROPOSALS[nextIdx].slug);
  };

  const openRandomWindow = () => {
    const pool = filteredWindows.length > 0 ? filteredWindows : PROPOSALS;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (picked) {
      openWindow(picked.slug);
    }
  };

  if (activeWindow) {
    return (
      <DedicatedWindowPage
        item={activeWindow}
        onBack={closeWindow}
        onNavigate={navigatePage}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-sky-50/35 to-indigo-50/30 text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              setCategory('Todas');
              setSearch('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Portal de Ventanas
          </a>

          <nav
            aria-label="Filtrar categorías"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                  category === cat
                    ? 'text-blue-700 border-blue-600'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={openRandomWindow}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              <Shuffle className="w-4 h-4" />
              <span>Abrir al azar</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-8 py-10 space-y-8">
        {/* Clean Intro + Search Toolbar (No explanatory text walls) */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Elegí una ventana para entrar
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              20 páginas interactivas listas para abrir y usar directamente.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar ventana..."
                aria-label="Buscar ventana"
                className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
              />
            </div>

            <div className="flex md:hidden flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    category === cat
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 20 Interactive Windows Grid */}
        {filteredWindows.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
            <p className="text-base font-medium text-slate-900">
              No hay ventanas que coincidan con «{search}»
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCategory('Todas');
              }}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
            >
              Mostrar todas
            </button>
          </div>
        ) : (
          <section
            aria-label="Ventanas disponibles"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {filteredWindows.map((item) => {
              const styles = THEME_STYLES[item.theme];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openWindow(item.slug)}
                  className={`group text-left bg-white border border-slate-200/90 ${styles.hoverBorder} rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600`}
                >
                  {/* Colorful Window Header Strip */}
                  <div>
                    <div className={`h-2 w-full ${styles.topBar}`} />
                    <div className="p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <div
                          className={`w-10 h-10 rounded-xl ${styles.iconBg} ${styles.iconText} flex items-center justify-center`}
                        >
                          <WindowIcon id={item.id} className="w-5 h-5" />
                        </div>
                        <span className="font-mono tabular-nums text-xs font-semibold text-slate-400">
                          {String(item.id).padStart(2, '0')}
                        </span>
                      </div>

                      <div>
                        <h2 className="font-display text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                          {item.title}
                        </h2>
                        <p className="text-xs text-slate-500 mt-1">{item.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  {/* Window Action Footer */}
                  <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-xs font-medium text-slate-600 group-hover:text-blue-700 transition-colors">
                    <span>{item.category}</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      Entrar
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
}
