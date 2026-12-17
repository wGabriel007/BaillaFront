import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Download,
  Eye,
  Image as ImageIcon,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  BaillaEvent,
  EventStatus,
  RegistroCollection,
  SiteConfig,
} from '../../types/siteConfig';
import { siteConfigService } from '../../services/siteConfigService';

interface AdminPanelProps {
  config: SiteConfig;
  onUpdateConfig: (next: SiteConfig) => void;
  onBackToSite: () => void;
}

type AdminTab = 'tema' | 'quem-somos' | 'eventos' | 'registros';

export const AdminPanel: React.FC<AdminPanelProps> = ({
  config,
  onUpdateConfig,
  onBackToSite,
}) => {
  const [authenticated, setAuthenticated] = useState<boolean>(() =>
    siteConfigService.isAuthenticated()
  );
  const [accessKey, setAccessKey] = useState('bailla2026');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('tema');
  const [draft, setDraft] = useState<SiteConfig>(() => structuredClone(config));
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const fileImportRef = useRef<HTMLInputElement | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Conversão de upload local para Base64 (facilita testar imagens no localStorage)
  const handleImageUpload = (
    file: File | undefined,
    onLoad: (dataUrl: string) => void
  ) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoad(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (siteConfigService.login(accessKey)) {
      setAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Informe uma chave de acesso com pelo menos 4 caracteres.');
    }
  };

  const handleSaveAll = () => {
    siteConfigService.saveSiteConfig(draft);
    onUpdateConfig(draft);
    showToast('Alterações salvas e aplicadas ao site!');
  };

  const handleReset = () => {
    const fresh = siteConfigService.resetToDefault();
    setDraft(fresh);
    onUpdateConfig(fresh);
    showToast('Layout restaurado para o padrão original do Figma.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bailla-site-config.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Arquivo JSON exportado com sucesso.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as SiteConfig;
        setDraft(parsed);
        siteConfigService.saveSiteConfig(parsed);
        onUpdateConfig(parsed);
        showToast('Configuração JSON importada com sucesso!');
      } catch {
        showToast('Erro ao ler JSON. Verifique o formato do arquivo.');
      }
    };
    reader.readAsText(file);
  };

  // Tela de Login do Painel ADM
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#070101] text-white flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-[#E10600]/40 bg-[#110202] p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <span className="font-display-condensed text-3xl tracking-wider text-white">
              BAILLA <span className="text-[#E10600]">/ ADM</span>
            </span>
            <Lock size={20} className="text-[#E10600]" />
          </div>

          <p className="text-xs text-neutral-400 mb-6 leading-relaxed">
            Área administrativa para personalização de cores, textos, eventos e
            registros da Landing Page.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs text-neutral-300 mb-1.5">
                Chave de acesso (padrão demo: <code className="text-[#E10600]">bailla2026</code>)
              </label>
              <input
                type="password"
                value={accessKey}
                onChange={(e) => setAccessKey(e.target.value)}
                className="w-full rounded-lg bg-black border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#E10600]"
              />
              {loginError && (
                <p className="text-xs text-[#E10600] mt-1.5">{loginError}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#E10600] font-display-condensed text-lg uppercase tracking-wider text-white hover:brightness-110 transition-all"
            >
              ENTRAR NO PAINEL
            </button>

            <button
              type="button"
              onClick={onBackToSite}
              className="w-full py-2 text-xs text-neutral-400 hover:text-white flex items-center justify-center gap-1.5"
            >
              <ArrowLeft size={14} />
              Voltar para a Landing Page
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Helpers para manipulação de Eventos
  const addEvent = () => {
    const newEvt: BaillaEvent = {
      id: `evt-${Date.now()}`,
      title: 'NOVO EVENTO BAILLA',
      dayMonth: '15.05',
      year: '2027',
      status: 'PARTICIPAR',
      image:
        'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
      ticketUrl: '#contato',
      location: 'Igarassu, PE',
    };
    setDraft({
      ...draft,
      events: { ...draft.events, items: [...draft.events.items, newEvt] },
    });
  };

  const moveEvent = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= draft.events.items.length) return;
    const copy = [...draft.events.items];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setDraft({ ...draft, events: { ...draft.events, items: copy } });
  };

  const updateEvent = (index: number, patch: Partial<BaillaEvent>) => {
    const copy = [...draft.events.items];
    copy[index] = { ...copy[index], ...patch };
    setDraft({ ...draft, events: { ...draft.events, items: copy } });
  };

  const removeEvent = (index: number) => {
    const copy = draft.events.items.filter((_, idx) => idx !== index);
    setDraft({ ...draft, events: { ...draft.events, items: copy } });
  };

  // Helpers para manipulação de Coleções de Registros
  const addCollection = () => {
    const nextCol: RegistroCollection = {
      id: `reg-${Date.now()}`,
      title: 'NOVA EDIÇÃO BAILLA',
      description: 'Descrição breve sobre esta edição e seus registros.',
      buttonLabel: 'VER REGISTROS',
      photos: [
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      ],
    };
    setDraft({
      ...draft,
      registros: {
        ...draft.registros,
        collections: [...draft.registros.collections, nextCol],
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#080101] text-white pb-20">
      {/* Barra Superior Fixa do Painel ADM */}
      <header className="sticky top-0 z-40 bg-[#0E0101]/95 backdrop-blur-md border-b border-[#E10600]/30 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg border border-white/15 hover:bg-white/5 text-neutral-300"
            >
              <Eye size={14} />
              <span>Ver Site</span>
            </button>
            <div>
              <h1 className="font-display-condensed text-2xl uppercase tracking-wide">
                PAINEL ADM <span className="text-[#E10600]">/ BAILLA</span>
              </h1>
            </div>
          </div>

          {/* Ações Globais */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg border border-white/15 hover:bg-white/5 text-neutral-300"
              title="Exportar configuração em JSON"
            >
              <Download size={14} />
              <span className="hidden sm:inline">Exportar JSON</span>
            </button>

            <button
              onClick={() => fileImportRef.current?.click()}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg border border-white/15 hover:bg-white/5 text-neutral-300"
              title="Importar arquivo JSON"
            >
              <Upload size={14} />
              <span className="hidden sm:inline">Importar JSON</span>
            </button>
            <input
              ref={fileImportRef}
              type="file"
              accept=".json"
              onChange={handleImportJson}
              className="hidden"
            />

            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg border border-white/15 hover:bg-white/5 text-neutral-300"
              title="Restaurar padrão do Figma"
            >
              <RotateCcw size={14} />
              <span className="hidden sm:inline">Restaurar Padrão</span>
            </button>

            <button
              onClick={handleSaveAll}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg bg-[#E10600] text-white hover:brightness-110 shadow-lg"
            >
              <Save size={14} />
              <span>Salvar Alterações</span>
            </button>

            <button
              onClick={() => {
                siteConfigService.logout();
                setAuthenticated(false);
              }}
              aria-label="Sair do painel"
              className="p-2 rounded-lg border border-white/10 text-neutral-400 hover:text-white"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </header>

      {/* Toast de feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#180202] border border-[#E10600] text-white text-xs px-4 py-3 rounded-xl shadow-2xl">
          {toastMessage}
        </div>
      )}

      <main className="max-w-6xl mx-auto px-6 pt-8">
        {/* Navegação por Abas */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4 mb-8">
          {[
            { id: 'tema', label: '1. Tema, Hero & Contato' },
            { id: 'quem-somos', label: '2. 01/ Quem Somos?' },
            { id: 'eventos', label: '3. 02/ Eventos' },
            { id: 'registros', label: '4. 03/ Registros' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as AdminTab)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-[#E10600] text-white'
                  : 'bg-[#140202] text-neutral-300 border border-white/10 hover:border-[#E10600]/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ABA 1: TEMA, HERO, CONTATO E FOOTER */}
        {activeTab === 'tema' && (
          <div className="space-y-8">
            <section className="rounded-xl border border-white/10 bg-[#110202] p-6 space-y-5">
              <h2 className="font-display-condensed text-2xl uppercase text-white">
                Paleta de Cores
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-neutral-400 mb-1.5">
                    Cor de Destaque (Vermelho)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={draft.theme.accentColor}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          theme: { ...draft.theme, accentColor: e.target.value },
                        })
                      }
                      className="h-10 w-12 rounded bg-transparent border border-white/15 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={draft.theme.accentColor}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          theme: { ...draft.theme, accentColor: e.target.value },
                        })
                      }
                      className="flex-1 rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-neutral-400 mb-1.5">
                    Fundo Principal
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={draft.theme.bgColor}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          theme: { ...draft.theme, bgColor: e.target.value },
                        })
                      }
                      className="h-10 w-12 rounded bg-transparent border border-white/15 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={draft.theme.bgColor}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          theme: { ...draft.theme, bgColor: e.target.value },
                        })
                      }
                      className="flex-1 rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-neutral-400 mb-1.5">
                    Superfície / Cards
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={draft.theme.surfaceColor}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          theme: {
                            ...draft.theme,
                            surfaceColor: e.target.value,
                          },
                        })
                      }
                      className="h-10 w-12 rounded bg-transparent border border-white/15 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={draft.theme.surfaceColor}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          theme: {
                            ...draft.theme,
                            surfaceColor: e.target.value,
                          },
                        })
                      }
                      className="flex-1 rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              </div>
            </section>

                        {/* ESTÚDIO DE GRADIENTE ANIMADO 100% TELA */}
            <section className="rounded-xl border border-[#E10600]/30 bg-[#110202] p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display-condensed text-2xl uppercase text-white">
                    Estúdio de Gradiente Animado (100% do Site)
                  </h2>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Ajuste cores, intensidade, velocidade e suavidade em tempo real com prévia ao vivo.
                  </p>
                </div>

                <label className="inline-flex items-center gap-2 text-xs text-neutral-200 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={draft.gradient.enabled}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        gradient: {
                          ...draft.gradient,
                          enabled: e.target.checked,
                        },
                      })
                    }
                    className="h-4 w-4 accent-[#E10600] rounded"
                  />
                  <span>Ativar gradiente animado</span>
                </label>
              </div>

              {/* Pré-visualização ao vivo */}
              <div
                className="relative h-44 w-full overflow-hidden rounded-xl border border-white/15"
                style={{
                  background: draft.gradient.baseColor,
                  ['--grad-base' as string]: draft.gradient.baseColor,
                  ['--grad-primary' as string]: draft.gradient.primaryColor,
                  ['--grad-secondary' as string]: draft.gradient.secondaryColor,
                  ['--grad-opacity' as string]: String(
                    draft.gradient.enabled ? draft.gradient.intensity / 100 : 0
                  ),
                  ['--grad-speed' as string]: `${draft.gradient.speed}s`,
                  ['--grad-blur' as string]: `${Math.round(draft.gradient.blur * 0.55)}px`,
                }}
              >
                {draft.gradient.enabled && (
                  <>
                    <div className="bailla-orb bailla-orb--one" style={{ width: '55%', height: '140%', minWidth: 160, minHeight: 160 }} />
                    <div className="bailla-orb bailla-orb--two" style={{ width: '50%', height: '140%', minWidth: 160, minHeight: 160 }} />
                    <div className="bailla-orb bailla-orb--three" style={{ width: '48%', height: '120%', minWidth: 140, minHeight: 140 }} />
                  </>
                )}
                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
                  <span className="font-display-condensed text-3xl uppercase tracking-wide text-white drop-shadow">
                    BAILLA FESTIVAL
                  </span>
                  <span className="text-[11px] text-white/80 mt-1">
                    Prévia em tempo real • Intensidade {draft.gradient.intensity}% • Ciclo {draft.gradient.speed}s
                  </span>
                </div>
              </div>

              {/* Presets rápidos */}
              <div className="space-y-2">
                <span className="block text-[11px] uppercase tracking-wider text-neutral-400">
                  Presets Rápidos
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    {
                      name: 'BAILLA Blood',
                      primaryColor: '#E10600',
                      secondaryColor: '#5C0404',
                      baseColor: '#0A0101',
                      intensity: 68,
                      speed: 14,
                      blur: 90,
                    },
                    {
                      name: 'Disney+ Deep Blue',
                      primaryColor: '#0063E5',
                      secondaryColor: '#1A1D49',
                      baseColor: '#040714',
                      intensity: 75,
                      speed: 16,
                      blur: 95,
                    },
                    {
                      name: 'Neon Crimson',
                      primaryColor: '#FF0055',
                      secondaryColor: '#4A00E0',
                      baseColor: '#08010D',
                      intensity: 78,
                      speed: 10,
                      blur: 85,
                    },
                    {
                      name: 'Sóbrio Velvet',
                      primaryColor: '#991B1B',
                      secondaryColor: '#290505',
                      baseColor: '#050101',
                      intensity: 45,
                      speed: 24,
                      blur: 110,
                    },
                  ].map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          gradient: {
                            ...draft.gradient,
                            enabled: true,
                            primaryColor: preset.primaryColor,
                            secondaryColor: preset.secondaryColor,
                            baseColor: preset.baseColor,
                            intensity: preset.intensity,
                            speed: preset.speed,
                            blur: preset.blur,
                          },
                        })
                      }
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/15 bg-black/50 hover:bg-white/10 text-xs text-neutral-200 transition-colors"
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-white/20"
                        style={{
                          background: `linear-gradient(135deg, ${preset.primaryColor}, ${preset.secondaryColor})`,
                        }}
                      />
                      <span>{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Cores do gradiente */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(
                  [
                    ['primaryColor', 'Cor Principal (Orbe 1)'],
                    ['secondaryColor', 'Cor Secundária (Orbe 2)'],
                    ['baseColor', 'Cor Base (Fundo)'],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key}>
                    <label className="block text-xs text-neutral-300 mb-1.5">
                      {label}
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={draft.gradient[key]}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            gradient: {
                              ...draft.gradient,
                              [key]: e.target.value,
                            },
                          })
                        }
                        className="h-10 w-12 rounded bg-transparent border border-white/15 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={draft.gradient[key]}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            gradient: {
                              ...draft.gradient,
                              [key]: e.target.value,
                            },
                          })
                        }
                        className="flex-1 rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Sliders: Intensidade, Velocidade e Blur */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-neutral-300">Intensidade</span>
                    <span className="text-white font-semibold">
                      {draft.gradient.intensity}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={draft.gradient.intensity}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        gradient: {
                          ...draft.gradient,
                          intensity: Number(e.target.value),
                        },
                      })
                    }
                    className="w-full accent-[#E10600] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-neutral-300">Velocidade (ciclo)</span>
                    <span className="text-white font-semibold">
                      {draft.gradient.speed}s {draft.gradient.speed <= 10 ? '(rápido)' : draft.gradient.speed >= 22 ? '(lento)' : ''}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={40}
                    value={draft.gradient.speed}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        gradient: {
                          ...draft.gradient,
                          speed: Number(e.target.value),
                        },
                      })
                    }
                    className="w-full accent-[#E10600] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-neutral-300">Suavidade (Blur)</span>
                    <span className="text-white font-semibold">
                      {draft.gradient.blur}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={140}
                    value={draft.gradient.blur}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        gradient: {
                          ...draft.gradient,
                          blur: Number(e.target.value),
                        },
                      })
                    }
                    className="w-full accent-[#E10600] cursor-pointer"
                  />
                </div>
              </div>
            </section>

            {/* HERO */}
            <section className="rounded-xl border border-white/10 bg-[#110202] p-6 space-y-4">
              <h2 className="font-display-condensed text-2xl uppercase text-white">
                Topo, Logo & Seção Hero
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-neutral-400 mb-1">
                    Texto ao lado da Logo (Topo)
                  </label>
                  <input
                    type="text"
                    value={draft.hero.brandBadgeLabel}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, brandBadgeLabel: e.target.value },
                      })
                    }
                    className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-400 mb-1">
                    Logo do Topo (URL ou Upload)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={draft.hero.logoUrl}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          hero: { ...draft.hero, logoUrl: e.target.value },
                        })
                      }
                      className="flex-1 rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                    />
                    <label className="px-3 py-2 rounded-lg border border-white/15 bg-black hover:bg-white/5 text-xs cursor-pointer inline-flex items-center gap-1.5">
                      <ImageIcon size={14} />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageUpload(e.target.files?.[0], (url) =>
                            setDraft({
                              ...draft,
                              hero: { ...draft.hero, logoUrl: url },
                            })
                          )
                        }
                      />
                    </label>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-neutral-400 mb-1">
                    Eyebrow (texto vermelho acima do título)
                  </label>
                  <input
                    type="text"
                    value={draft.hero.eyebrow}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, eyebrow: e.target.value },
                      })
                    }
                    className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-400 mb-1">
                    Título Principal
                  </label>
                  <input
                    type="text"
                    value={draft.hero.title}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, title: e.target.value },
                      })
                    }
                    className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">
                  Subtítulo
                </label>
                <textarea
                  rows={2}
                  value={draft.hero.subtitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      hero: { ...draft.hero, subtitle: e.target.value },
                    })
                  }
                  className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">
                  Imagem de Fundo do Hero (URL ou Upload)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={draft.hero.backgroundImage}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: {
                          ...draft.hero,
                          backgroundImage: e.target.value,
                        },
                      })
                    }
                    className="flex-1 rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                  />
                  <label className="px-3 py-2 rounded-lg border border-white/15 bg-black hover:bg-white/5 text-xs cursor-pointer inline-flex items-center gap-1.5">
                    <ImageIcon size={14} />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], (url) =>
                          setDraft({
                            ...draft,
                            hero: { ...draft.hero, backgroundImage: url },
                          })
                        )
                      }
                    />
                  </label>
                </div>
              </div>
            </section>

            {/* CONTATO & RODAPÉ */}
            <section className="rounded-xl border border-white/10 bg-[#110202] p-6 space-y-4">
              <h2 className="font-display-condensed text-2xl uppercase text-white">
                04/ Contato & Rodapé
              </h2>
              <div>
                <label className="block text-xs text-neutral-400 mb-1">
                  Título do Banner de Contato
                </label>
                <input
                  type="text"
                  value={draft.contact.bannerTitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: {
                        ...draft.contact,
                        bannerTitle: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs text-neutral-400 mb-1">
                  Texto de Convite
                </label>
                <textarea
                  rows={3}
                  value={draft.contact.bannerDescription}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: {
                        ...draft.contact,
                        bannerDescription: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-neutral-400 mb-1">
                    Instagram URL
                  </label>
                  <input
                    type="text"
                    value={draft.footer.instagramUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        footer: {
                          ...draft.footer,
                          instagramUrl: e.target.value,
                        },
                      })
                    }
                    className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-400 mb-1">
                    TikTok URL
                  </label>
                  <input
                    type="text"
                    value={draft.footer.tiktokUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        footer: { ...draft.footer, tiktokUrl: e.target.value },
                      })
                    }
                    className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ABA 2: QUEM SOMOS */}
        {activeTab === 'quem-somos' && (
          <div className="rounded-xl border border-white/10 bg-[#110202] p-6 space-y-5">
            <h2 className="font-display-condensed text-2xl uppercase text-white">
              Editar Seção 01/ Quem Somos?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-neutral-400 mb-1">
                  Frase Destaque (Parte Branca)
                </label>
                <input
                  type="text"
                  value={draft.about.headlineWhite}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      about: { ...draft.about, headlineWhite: e.target.value },
                    })
                  }
                  className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">
                  Frase Destaque (Parte Vermelha)
                </label>
                <input
                  type="text"
                  value={draft.about.headlineAccent}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      about: { ...draft.about, headlineAccent: e.target.value },
                    })
                  }
                  className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                />
              </div>
            </div>

            {/* Imagens */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-neutral-400 mb-1">
                  Foto Superior Direita (URL ou Upload)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={draft.about.imageTopRight}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        about: {
                          ...draft.about,
                          imageTopRight: e.target.value,
                        },
                      })
                    }
                    className="flex-1 rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                  />
                  <label className="px-3 py-2 rounded-lg border border-white/15 bg-black hover:bg-white/5 text-xs cursor-pointer inline-flex items-center gap-1">
                    <ImageIcon size={14} />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], (url) =>
                          setDraft({
                            ...draft,
                            about: { ...draft.about, imageTopRight: url },
                          })
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">
                  Foto Inferior Esquerda (URL ou Upload)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={draft.about.imageBottomLeft}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        about: {
                          ...draft.about,
                          imageBottomLeft: e.target.value,
                        },
                      })
                    }
                    className="flex-1 rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                  />
                  <label className="px-3 py-2 rounded-lg border border-white/15 bg-black hover:bg-white/5 text-xs cursor-pointer inline-flex items-center gap-1">
                    <ImageIcon size={14} />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], (url) =>
                          setDraft({
                            ...draft,
                            about: { ...draft.about, imageBottomLeft: url },
                          })
                        )
                      }
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* 3 Parágrafos */}
            <div className="space-y-3">
              <label className="block text-xs text-neutral-400">
                Parágrafos Institucionais
              </label>
              {draft.about.paragraphs.map((p, idx) => (
                <textarea
                  key={idx}
                  rows={2}
                  value={p}
                  onChange={(e) => {
                    const nextParagraphs = [...draft.about.paragraphs];
                    nextParagraphs[idx] = e.target.value;
                    setDraft({
                      ...draft,
                      about: { ...draft.about, paragraphs: nextParagraphs },
                    });
                  }}
                  className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                />
              ))}
            </div>
          </div>
        )}

        {/* ABA 3: EVENTOS */}
        {activeTab === 'eventos' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display-condensed text-2xl uppercase text-white">
                Gerenciar Eventos ({draft.events.items.length})
              </h2>
              <button
                onClick={addEvent}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E10600] text-xs font-semibold text-white hover:brightness-110"
              >
                <Plus size={15} />
                <span>Adicionar Evento</span>
              </button>
            </div>

            {draft.events.items.map((evt, idx) => (
              <div
                key={evt.id}
                className="rounded-xl border border-white/10 bg-[#110202] p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-3">
                  <label className="block text-[11px] text-neutral-400 mb-1">
                    Nome do Evento
                  </label>
                  <input
                    type="text"
                    value={evt.title}
                    onChange={(e) =>
                      updateEvent(idx, { title: e.target.value })
                    }
                    className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[11px] text-neutral-400 mb-1">
                    Dia.Mês
                  </label>
                  <input
                    type="text"
                    value={evt.dayMonth}
                    onChange={(e) =>
                      updateEvent(idx, { dayMonth: e.target.value })
                    }
                    placeholder="25.12"
                    className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                  />
                </div>

                <div className="md:col-span-1">
                  <label className="block text-[11px] text-neutral-400 mb-1">
                    Ano
                  </label>
                  <input
                    type="text"
                    value={evt.year}
                    onChange={(e) => updateEvent(idx, { year: e.target.value })}
                    placeholder="2026"
                    className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[11px] text-neutral-400 mb-1">
                    Status
                  </label>
                  <select
                    value={evt.status}
                    onChange={(e) =>
                      updateEvent(idx, {
                        status: e.target.value as EventStatus,
                      })
                    }
                    className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                  >
                    <option value="PARTICIPAR">PARTICIPAR</option>
                    <option value="FINALIZADO">FINALIZADO</option>
                  </select>
                </div>

                <div className="md:col-span-3">
                  <label className="block text-[11px] text-neutral-400 mb-1">
                    Imagem (URL ou Upload)
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={evt.image}
                      onChange={(e) =>
                        updateEvent(idx, { image: e.target.value })
                      }
                      className="flex-1 rounded-lg bg-black border border-white/15 px-2.5 py-2 text-xs"
                    />
                    <label className="px-2.5 py-2 rounded-lg border border-white/15 bg-black hover:bg-white/5 cursor-pointer flex items-center">
                      <ImageIcon size={13} />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageUpload(e.target.files?.[0], (url) =>
                            updateEvent(idx, { image: url })
                          )
                        }
                      />
                    </label>
                  </div>
                </div>

                {/* Controles de ordem e exclusão */}
                <div className="md:col-span-1 flex items-center justify-end gap-1 pt-4 md:pt-0">
                  <button
                    onClick={() => moveEvent(idx, -1)}
                    aria-label="Mover para cima"
                    className="p-1.5 rounded bg-black border border-white/10 hover:border-white/30"
                  >
                    <ArrowUp size={13} />
                  </button>
                  <button
                    onClick={() => moveEvent(idx, 1)}
                    aria-label="Mover para baixo"
                    className="p-1.5 rounded bg-black border border-white/10 hover:border-white/30"
                  >
                    <ArrowDown size={13} />
                  </button>
                  <button
                    onClick={() => removeEvent(idx)}
                    aria-label="Excluir evento"
                    className="p-1.5 rounded bg-black border border-[#E10600]/40 text-[#E10600] hover:bg-[#E10600] hover:text-white"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ABA 4: REGISTROS */}
        {activeTab === 'registros' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display-condensed text-2xl uppercase text-white">
                Coleções de Registros ({draft.registros.collections.length})
              </h2>
              <button
                onClick={addCollection}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E10600] text-xs font-semibold text-white hover:brightness-110"
              >
                <Plus size={15} />
                <span>Nova Coleção</span>
              </button>
            </div>

            {draft.registros.collections.map((col, colIdx) => (
              <div
                key={col.id}
                className="rounded-xl border border-white/10 bg-[#110202] p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                    <div>
                      <label className="block text-xs text-neutral-400 mb-1">
                        Título da Coleção
                      </label>
                      <input
                        type="text"
                        value={col.title}
                        onChange={(e) => {
                          const cols = [...draft.registros.collections];
                          cols[colIdx] = { ...cols[colIdx], title: e.target.value };
                          setDraft({
                            ...draft,
                            registros: { ...draft.registros, collections: cols },
                          });
                        }}
                        className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-neutral-400 mb-1">
                        Descrição Curta
                      </label>
                      <input
                        type="text"
                        value={col.description}
                        onChange={(e) => {
                          const cols = [...draft.registros.collections];
                          cols[colIdx] = {
                            ...cols[colIdx],
                            description: e.target.value,
                          };
                          setDraft({
                            ...draft,
                            registros: { ...draft.registros, collections: cols },
                          });
                        }}
                        className="w-full rounded-lg bg-black border border-white/15 px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  {draft.registros.collections.length > 1 && (
                    <button
                      onClick={() => {
                        const cols = draft.registros.collections.filter(
                          (_, i) => i !== colIdx
                        );
                        setDraft({
                          ...draft,
                          registros: { ...draft.registros, collections: cols },
                        });
                      }}
                      className="p-2 rounded-lg border border-[#E10600]/40 text-[#E10600] hover:bg-[#E10600] hover:text-white"
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>

                {/* Lista de fotos da coleção */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-neutral-400">
                      Fotos da Galeria ({col.photos.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const cols = [...draft.registros.collections];
                        cols[colIdx] = {
                          ...cols[colIdx],
                          photos: [
                            ...cols[colIdx].photos,
                            'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
                          ],
                        };
                        setDraft({
                          ...draft,
                          registros: { ...draft.registros, collections: cols },
                        });
                      }}
                      className="text-xs text-[#E10600] hover:underline inline-flex items-center gap-1"
                    >
                      <Plus size={13} /> Adicionar Foto
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {col.photos.map((photoUrl, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2">
                        <img
                          src={photoUrl}
                          alt=""
                          className="w-10 h-12 rounded object-cover border border-white/15 shrink-0"
                        />
                        <input
                          type="text"
                          value={photoUrl}
                          onChange={(e) => {
                            const cols = [...draft.registros.collections];
                            const nextPhotos = [...cols[colIdx].photos];
                            nextPhotos[pIdx] = e.target.value;
                            cols[colIdx] = { ...cols[colIdx], photos: nextPhotos };
                            setDraft({
                              ...draft,
                              registros: {
                                ...draft.registros,
                                collections: cols,
                              },
                            });
                          }}
                          className="flex-1 rounded-lg bg-black border border-white/15 px-2.5 py-2 text-xs"
                        />
                        <label className="p-2 rounded-lg border border-white/15 bg-black hover:bg-white/5 cursor-pointer">
                          <ImageIcon size={13} />
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleImageUpload(e.target.files?.[0], (url) => {
                                const cols = [...draft.registros.collections];
                                const nextPhotos = [...cols[colIdx].photos];
                                nextPhotos[pIdx] = url;
                                cols[colIdx] = {
                                  ...cols[colIdx],
                                  photos: nextPhotos,
                                };
                                setDraft({
                                  ...draft,
                                  registros: {
                                    ...draft.registros,
                                    collections: cols,
                                  },
                                });
                              })
                            }
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            const cols = [...draft.registros.collections];
                            const nextPhotos = cols[colIdx].photos.filter(
                              (_, i) => i !== pIdx
                            );
                            cols[colIdx] = { ...cols[colIdx], photos: nextPhotos };
                            setDraft({
                              ...draft,
                              registros: {
                                ...draft.registros,
                                collections: cols,
                              },
                            });
                          }}
                          className="p-2 rounded-lg border border-white/10 text-neutral-400 hover:text-[#E10600]"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
