import {
  Calendar,
  ChevronDown,
  Download,
  Filter,
  Lightbulb,
  Search,
  Settings2,
  TrendingUp,
} from 'lucide-react';
import React from 'react';

export function DiaryView() {
  return (
    <div className="flex-1 flex flex-col h-full bg-background relative overflow-hidden">
      <header className="bg-surface/80 backdrop-blur-xl border-b border-outline-variant flex justify-between items-center h-16 px-8 z-40 sticky top-0 shrink-0">
        <nav className="flex gap-4">
          {['1m', '5m', '15m', '1h', '4h'].map(tf => (
            <button key={tf} className="text-on-surface-variant hover:text-primary font-label-md px-2 py-1 rounded">
              {tf}
            </button>
          ))}
          <button className="text-primary font-bold border-b-2 border-primary font-label-md px-2 py-1">
            1D
          </button>
        </nav>
        <div className="flex items-center gap-4">
          <span className="font-label-sm text-on-surface-variant border border-outline-variant px-3 py-1 rounded-full">
            Crypto, Forex, Gold
          </span>
          <button className="border border-secondary-container text-secondary-container hover:bg-secondary-container/10 font-label-md px-4 py-1.5 rounded-lg transition-colors flex items-center gap-2">
            <Brain size={18} /> Analyze AI
          </button>
          <div className="border-l border-outline-variant pl-4 ml-2">
            <button className="text-on-surface-variant hover:text-primary">
              <Settings2 size={20} />
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-24">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="font-headline-lg text-on-surface mb-1 font-bold">
              Diário de Performance e Aprendizado
            </h2>
            <p className="font-body-md text-on-surface-variant">
              Visão geral de performance, registro de operações e insights.
            </p>
          </div>
          <div className="flex gap-2 hidden md:flex">
            <button className="px-4 py-2 border border-outline-variant rounded-lg font-label-md text-on-surface-variant hover:bg-surface-container flex items-center gap-2">
              <Calendar size={16} /> Este Mês
            </button>
            <button className="px-4 py-2 border border-outline-variant rounded-lg font-label-md text-on-surface-variant hover:bg-surface-container flex items-center gap-2">
              <Download size={16} /> Exportar
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-surface-container rounded-xl p-5 relative overflow-hidden border border-outline-variant">
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>
            <p className="font-label-sm text-on-surface-variant mb-1">Taxa de Acerto</p>
            <h3 className="font-headline-lg text-primary-container">68.5%</h3>
          </div>
          
          <div className="bg-surface-container rounded-xl p-5 border border-outline-variant flex flex-col justify-center">
            <p className="font-label-sm text-on-surface-variant mb-1">Fator de Lucro</p>
            <div className="flex items-baseline gap-2">
              <h3 className="font-headline-lg text-on-surface">2.45</h3>
              <span className="font-label-sm text-primary-container flex items-center">
                <TrendingUp size={14} className="mr-1" /> +0.12
              </span>
            </div>
          </div>
          
          <div className="bg-surface-container rounded-xl p-5 border-t-2 border-t-secondary-container border-l border-r border-b border-outline-variant flex flex-col justify-center bg-gradient-to-br from-surface-container to-secondary-container/10">
            <p className="font-label-sm text-on-surface-variant mb-1">Lucro Líquido Total</p>
            <h3 className="font-headline-lg text-primary-container">+R$ 12.450,00</h3>
          </div>
          
          <div className="bg-surface-container rounded-xl p-5 border border-outline-variant border-l-4 border-l-error-container flex flex-col justify-center">
            <p className="font-label-sm text-on-surface-variant mb-1">Drawdown Máximo</p>
            <div className="flex items-baseline gap-2">
              <h3 className="font-headline-lg text-error-container">4.2%</h3>
              <span className="font-label-sm text-on-surface-variant">R$ -1.240,00</span>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6 min-h-[300px]">
          <div className="bg-surface-container rounded-xl p-5 border border-outline-variant lg:col-span-2 flex flex-col">
             <div className="flex justify-between items-center mb-4">
              <h4 className="font-label-md text-on-surface font-semibold">Curva de Capital</h4>
              <div className="flex gap-1">
                <span className="font-label-sm bg-surface px-2 py-0.5 rounded text-on-surface border border-outline-variant">W</span>
                <span className="font-label-sm bg-primary/20 text-primary px-2 py-0.5 rounded">M</span>
                <span className="font-label-sm bg-surface px-2 py-0.5 rounded text-on-surface border border-outline-variant">Y</span>
              </div>
            </div>
            <div className="flex-1 relative w-full border-b border-l border-outline-variant/30 flex items-end">
              <div className="absolute w-full h-full flex flex-col justify-between">
                {[1,2,3,4].map(i => <div key={i} className="border-t border-outline-variant/10 w-full"></div>)}
              </div>
              <div className="relative w-full h-full overflow-hidden flex items-end px-2 pb-2">
                <div className="w-full h-[80%] bg-gradient-to-t from-primary-container/20 to-transparent relative" style={{clipPath: 'polygon(0 100%, 0 60%, 10% 50%, 20% 70%, 30% 40%, 40% 45%, 50% 20%, 60% 35%, 70% 10%, 80% 25%, 90% 5%, 100% 10%, 100% 100%)'}}>
                  <svg className="absolute top-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <path d="M0 60 L10 50 L20 70 L30 40 L40 45 L50 20 L60 35 L70 10 L80 25 L90 5 L100 10" fill="none" stroke="#00F076" strokeWidth="2" vectorEffect="non-scaling-stroke"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          {/* Heatmap */}
          <div className="bg-surface-container rounded-xl p-5 border border-outline-variant flex flex-col">
            <h4 className="font-label-md text-on-surface font-semibold mb-4">Performance Diária</h4>
            <div className="grid grid-cols-7 gap-1.5 flex-1 content-start">
              {['D','S','T','Q','Q','S','S'].map((d, index) => <div key={`${d}-${index}`} className="text-center font-label-sm text-on-surface-variant">{d}</div>)}
              {Array.from({length: 25}).map((_, i) => {
                const isWin = i % 3 === 0;
                const isLoss = i % 7 === 0;
                const isCurrent = i === 18;
                let bgClass = "bg-surface";
                if(isWin) bgClass = "bg-primary-container/60 border border-primary-container";
                if(isLoss) bgClass = "bg-error-container/40 border border-error-container/50";
                
                return (
                  <div key={i} className={`aspect-square rounded-[4px] ${bgClass} ${isCurrent ? 'ring-2 ring-secondary-container flex items-center justify-center' : ''}`}>
                    {isCurrent && <div className="w-1.5 h-1.5 bg-secondary-container rounded-full glow-blue"></div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Insight Widget */}
        <div className="bg-gradient-to-r from-secondary-container/10 to-transparent rounded-xl p-5 mb-6 border-l-4 border-l-secondary-container border border-outline-variant/50">
          <div className="flex gap-4 items-start">
            <div className="p-2 bg-secondary-container/20 rounded-lg text-secondary-container shrink-0">
              <Lightbulb size={24} />
            </div>
            <div>
              <h4 className="font-label-md text-on-surface font-semibold mb-1 text-lg">Aprendizado do Dia: Compressão e Volume</h4>
              <p className="font-body-md text-on-surface/80">
                Observando seu último gain no <strong>BTC/USD</strong>, a aplicação do conceito de "Breakout após compressão de Bollinger" foi executada com perfeição. O fator decisivo foi aguardar a confirmação do volume. <strong className="text-secondary-container">Dica da Academia IA:</strong> Em ativos muito voláteis, a paciência para a confirmação de volume evita armadilhas em 60% dos casos.
              </p>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-surface-container rounded-xl border border-outline-variant overflow-hidden flex flex-col">
          <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-low/50">
            <h4 className="font-label-md text-on-surface font-semibold text-lg">Registro de Operações</h4>
            <div className="flex gap-2">
              <div className="relative hidden md:block">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                <input type="text" placeholder="Buscar ativo..." className="bg-surface border border-outline-variant rounded-lg pl-9 pr-4 py-1.5 font-label-sm text-on-surface focus:border-secondary-container outline-none w-48" />
              </div>
              <button className="p-1.5 border border-outline-variant rounded-lg text-on-surface-variant hover:bg-surface transition-colors">
                <Filter size={18} />
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low/30">
                  <th className="p-4 font-label-sm text-on-surface-variant">Ativo</th>
                  <th className="p-4 font-label-sm text-on-surface-variant">Lado</th>
                  <th className="p-4 font-label-sm text-on-surface-variant">Entrada</th>
                  <th className="p-4 font-label-sm text-on-surface-variant">Saída</th>
                  <th className="p-4 font-label-sm text-on-surface-variant">Resultado</th>
                  <th className="p-4 font-label-sm text-on-surface-variant w-1/3">Nota AI</th>
                  <th className="p-4"></th>
                </tr>
              </thead>
              <tbody className="font-body-md text-on-surface">
                {/* Row 1 */}
                <tr className="border-b border-outline-variant/40 hover:bg-surface-container-highest transition-colors">
                  <td className="p-4 font-semibold">BTC/USD</td>
                  <td className="p-4"><span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-bold tracking-wide">LONG</span></td>
                  <td className="p-4 font-mono text-sm opacity-90">64,250.00</td>
                  <td className="p-4 font-mono text-sm opacity-90">65,100.00</td>
                  <td className="p-4 font-mono text-sm text-primary-container font-bold">+1.32% <br/><span className="text-xs text-on-surface-variant font-normal">+R$ 450,00</span></td>
                  <td className="p-4 text-sm text-on-surface/80"><span className="text-secondary-container font-bold mr-1">AI:</span> Breakout detectado após compressão de Bollinger. Volume suportou.</td>
                  <td className="p-4 text-right"><ChevronDown size={20} className="text-on-surface-variant" /></td>
                </tr>
                {/* Row 2 */}
                <tr className="border-b border-outline-variant/40 hover:bg-surface-container-highest transition-colors">
                  <td className="p-4 font-semibold">EUR/USD</td>
                  <td className="p-4"><span className="px-3 py-1 bg-error-container/10 text-error-container border border-error-container/20 rounded-full text-xs font-bold tracking-wide">SHORT</span></td>
                  <td className="p-4 font-mono text-sm opacity-90">1.08540</td>
                  <td className="p-4 font-mono text-sm opacity-90">1.08620</td>
                  <td className="p-4 font-mono text-sm text-error-container font-bold">-0.07% <br/><span className="text-xs text-on-surface-variant font-normal">-R$ 120,00</span></td>
                  <td className="p-4 text-sm text-on-surface/80"><span className="text-secondary-container font-bold mr-1">AI:</span> Stop loss acionado por ruído de notícia não mapeada.</td>
                  <td className="p-4 text-right"><ChevronDown size={20} className="text-on-surface-variant" /></td>
                </tr>
                {/* Row 3 */}
                <tr className="border-b border-secondary-container/20 bg-secondary-container/5 hover:bg-secondary-container/10 transition-colors">
                  <td className="p-4 font-semibold flex items-center gap-2 mt-2">
                    <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
                    XAU/USD
                  </td>
                  <td className="p-4"><span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-bold tracking-wide">LONG</span></td>
                  <td className="p-4 font-mono text-sm opacity-90">2,340.10</td>
                  <td className="p-4 text-sm text-on-surface-variant italic">Em andamento</td>
                  <td className="p-4 font-mono text-sm text-primary-container font-bold">+0.15% <br/><span className="text-xs text-on-surface-variant font-normal">+R$ 45,00</span></td>
                  <td className="p-4 text-sm text-on-surface/80 italic">Aguardando fechamento da vela H4 para trailing stop.</td>
                  <td className="p-4 text-right"><button className="text-secondary-container hover:bg-secondary-container/20 p-1.5 rounded-lg"><TrendingUp size={18} /></button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function Brain({ ...props }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/>
      <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/>
      <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>
      <path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/>
      <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/>
      <path d="M3.477 10.896a4 4 0 0 1 .585-.396"/>
      <path d="M19.938 10.5a4 4 0 0 1 .585.396"/>
      <path d="M6 18a4 4 0 0 1-1.967-.516"/>
      <path d="M19.967 17.484A4 4 0 0 1 18 18"/>
    </svg>
  );
}
