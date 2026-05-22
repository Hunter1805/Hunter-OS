import {
  Activity,
  ArrowUp,
  Brain,
  Droplets,
  Filter,
  LineChart,
  MapPin,
  MoreVertical,
  Search,
  Zap,
  TrendingUp,
} from 'lucide-react';
import React from 'react';

export function DashboardView() {
  return (
    <div className="flex-1 flex flex-col h-full bg-background relative overflow-hidden">
      {/* TopAppBar */}
      <header className="bg-surface/80 backdrop-blur-xl border-b border-outline-variant flex justify-between items-center h-16 px-6 z-40 sticky top-0 shrink-0">
        <div className="flex items-center gap-4 w-64">
          <div className="relative w-full group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary-container transition-colors w-4 h-4" />
            <input
              type="text"
              placeholder="Search BTC/USD..."
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-full py-1.5 pl-9 pr-4 text-on-surface font-label-sm focus:border-secondary-container focus:ring-1 focus:ring-secondary-container/50 focus:outline-none transition-all placeholder-on-surface-variant/50"
            />
          </div>
        </div>

        <div className="flex items-center gap-1 bg-surface-container-lowest border border-outline-variant rounded-lg p-1">
          {['1m', '5m'].map((tf) => (
            <button
              key={tf}
              className="px-3 py-1 rounded text-on-surface-variant hover:text-primary transition-opacity opacity-80 font-label-md"
            >
              {tf}
            </button>
          ))}
          <button className="px-3 py-1 rounded text-primary border-b-2 border-primary bg-surface-container-high font-label-md">
            15m
          </button>
          {['1h', '4h', '1D'].map((tf) => (
            <button
              key={tf}
              className="px-3 py-1 rounded text-on-surface-variant hover:text-primary transition-opacity opacity-80 font-label-md"
            >
              {tf}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 hidden md:flex">
          <button className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors opacity-80 font-label-md">
            Crypto
          </button>
          <div className="h-4 w-px bg-outline-variant mx-2"></div>
          <button className="text-on-surface-variant hover:text-on-surface transition-colors">
            <Filter size={18} />
          </button>
          <button className="text-on-surface-variant hover:text-on-surface transition-colors">
            <MoreVertical size={18} />
          </button>
          <button className="bg-primary-container text-on-primary-container font-label-md text-label-md font-bold py-1.5 px-4 rounded-lg flex items-center gap-2 hover:bg-primary-fixed transition-colors shadow-[0_0_15px_rgba(0,240,118,0.2)] ml-2">
            <Zap size={16} className="fill-current" />
            Analyze AI
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chart Area */}
        <div className="w-full lg:w-[70%] flex flex-col border-r border-outline-variant p-4 gap-4 h-full overflow-y-auto pb-16">
          <div className="flex justify-between items-start">
            <div className="flex items-baseline gap-3">
              <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface">
                BTC/USD
              </h2>
              <span className="font-headline-md text-headline-md text-primary-container font-mono">
                64,231.50
              </span>
              <span className="font-label-md text-label-md text-primary-container bg-primary-container/10 px-2 py-0.5 rounded flex items-center gap-1">
                <ArrowUp size={14} /> 2.45%
              </span>
            </div>
            <div className="flex gap-2">
              <div className="bg-surface-container-high border border-outline-variant rounded-full px-3 py-1 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Market Open
                </span>
              </div>
              <div className="bg-surface-container-high border border-outline-variant rounded-full px-3 py-1 flex items-center gap-2">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Sentiment:
                </span>
                <span className="font-label-sm text-label-sm text-primary-container font-bold">
                  Bullish
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-4 border-b border-outline-variant pb-2">
            <div className="flex gap-3 text-label-sm font-label-sm text-on-surface-variant">
              <span className="hover:text-primary cursor-pointer border-b border-transparent">
                EMA 9
              </span>
              <span className="hover:text-primary cursor-pointer border-b border-transparent">
                EMA 21
              </span>
              <span className="text-primary border-b border-primary font-bold">EMA 200</span>
              <div className="w-px h-3 bg-outline-variant self-center mx-1"></div>
              <span className="text-primary border-b border-primary font-bold">MACD</span>
              <span className="hover:text-primary cursor-pointer border-b border-transparent">
                RSI
              </span>
              <span className="hover:text-primary cursor-pointer border-b border-transparent">
                VOL
              </span>
            </div>
          </div>

          <div className="flex-1 min-h-[400px] bg-surface-container-lowest border border-outline-variant rounded-xl relative overflow-hidden flex flex-col group chart-grid">
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
              <span className="font-display-lg text-[120px] font-black text-on-surface">
                HUNTER OS
              </span>
            </div>

            <div className="flex-1 relative w-full h-full p-4">
              <div className="absolute right-4 top-4 bottom-8 w-12 flex flex-col justify-between items-end font-label-sm text-[10px] text-on-surface-variant font-mono">
                <span>65,000</span>
                <span>64,500</span>
                <span className="text-primary-container bg-primary-container/10 px-1 rounded">
                  64,231
                </span>
                <span>64,000</span>
                <span>63,500</span>
                <span>63,000</span>
              </div>
              <div className="absolute left-4 right-16 bottom-2 h-4 flex justify-between items-center font-label-sm text-[10px] text-on-surface-variant font-mono">
                <span>09:00</span>
                <span>10:00</span>
                <span>11:00</span>
                <span>12:00</span>
                <span>13:00</span>
                <span>14:00 (Now)</span>
              </div>

              {/* Candlesticks CSS Mockup */}
              <div className="absolute inset-4 right-16 bottom-8 flex items-end justify-around pb-12 gap-1 px-4">
                <div className="relative w-2 h-16 bg-error container flex flex-col items-center justify-center self-end mb-12">
                  <div className="absolute w-px h-24 bg-error"></div>
                </div>
                <div className="relative w-2 h-8 bg-error flex flex-col items-center justify-center self-end mb-8">
                  <div className="absolute w-px h-16 bg-error"></div>
                </div>
                <div className="relative w-2 h-24 bg-primary-container flex flex-col items-center justify-center self-end mb-4">
                  <div className="absolute w-px h-32 bg-primary-container"></div>
                </div>
                <div className="relative w-2 h-12 bg-primary-container flex flex-col items-center justify-center self-end mb-24">
                  <div className="absolute w-px h-20 bg-primary-container"></div>
                </div>
                <div className="relative w-2 h-32 bg-primary-container flex flex-col items-center justify-center self-end mb-32">
                  <div className="absolute w-px h-40 bg-primary-container"></div>
                </div>
                <div className="relative w-2 h-10 bg-error flex flex-col items-center justify-center self-end mb-56">
                  <div className="absolute w-px h-24 bg-error"></div>
                </div>
                <div className="relative w-2 h-48 bg-primary-container flex flex-col items-center justify-center self-end mb-48 shadow-[0_0_10px_rgba(0,240,118,0.5)]">
                  <div className="absolute w-px h-64 bg-primary-container"></div>
                  <div className="absolute right-[-45px] top-0 bg-primary-container text-on-primary-container text-[10px] px-1 py-0.5 rounded font-mono font-bold whitespace-nowrap z-10">
                    64,231
                  </div>
                  <div className="absolute right-0 top-1/2 w-[1000px] h-px bg-primary-container/30 border-t border-dashed border-primary-container/50 pointer-events-none"></div>
                </div>
              </div>

              {/* Lines */}
              <svg
                className="absolute inset-4 right-16 bottom-8 w-full h-full pointer-events-none"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,200 Q100,190 200,180 T400,150 T600,120 T800,100"
                  fill="none"
                  opacity="0.3"
                  stroke="#e1e2e6"
                  strokeDasharray="4 2"
                  strokeWidth="1.5"
                ></path>
                <path
                  d="M0,150 Q50,140 100,160 T200,200 T300,180 T400,100 T500,50"
                  fill="none"
                  opacity="0.7"
                  stroke="#4b8eff"
                  strokeWidth="2"
                ></path>
              </svg>

              {/* Volume */}
              <div className="absolute left-4 right-16 bottom-8 h-12 flex items-end justify-around gap-1 px-4 border-t border-outline-variant/30 pt-1">
                <div className="w-2 h-4 bg-error/30"></div>
                <div className="w-2 h-2 bg-error/30"></div>
                <div className="w-2 h-6 bg-primary-container/30"></div>
                <div className="w-2 h-3 bg-primary-container/30"></div>
                <div className="w-2 h-10 bg-primary-container/30"></div>
                <div className="w-2 h-5 bg-error/30"></div>
                <div className="w-2 h-12 bg-primary-container/50 border border-primary-container"></div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Sidebar */}
        <div className="hidden lg:flex w-[30%] flex-col p-4 gap-4 h-full overflow-y-auto pb-20">
          <div className="bg-surface-container-high border border-outline-variant rounded-xl p-4 flex flex-col gap-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-secondary-container"></div>
            <div className="flex items-center gap-2">
              <Brain className="text-secondary-container" size={20} />
              <h3 className="font-headline-md text-[16px] font-bold text-on-surface uppercase tracking-wide">
                IA Analisando Mercado
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-2">
              <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/50">
                <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">
                  Trend
                </span>
                <span className="font-label-md text-label-md text-primary-container font-bold flex items-center gap-1">
                  <TrendingUp size={14} /> Bullish
                </span>
              </div>
              <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/50">
                <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">
                  Structure
                </span>
                <span className="font-label-md text-label-md text-on-surface font-bold">
                  BOS identified
                </span>
              </div>
              <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/50">
                <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">
                  Liquidity
                </span>
                <span className="font-label-md text-label-md text-secondary-container font-bold">
                  Near region
                </span>
              </div>
              <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/50">
                <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">
                  Risk
                </span>
                <span className="font-label-md text-label-md text-error-container font-bold">
                  Moderate
                </span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant flex items-center justify-between">
              <span className="font-label-md text-label-md text-on-surface">AI Confidence</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 bg-surface-variant rounded-full overflow-hidden">
                  <div className="h-full bg-primary-container w-[74%] rounded-full shadow-[0_0_8px_rgba(0,240,118,0.6)]"></div>
                </div>
                <span className="font-label-md text-label-md font-bold text-primary-container">
                  74%
                </span>
              </div>
            </div>

            <div className="bg-secondary-container/10 border border-secondary-container/30 p-3 rounded-lg flex gap-3 items-start">
              <MapPin className="text-secondary-container mt-0.5 shrink-0" size={16} />
              <div>
                <span className="font-label-sm text-label-sm text-secondary-container font-bold block mb-0.5">
                  Conclusion
                </span>
                <p className="font-body-md text-[13px] text-on-surface/90 leading-tight">
                  Possible continuation of bullish trend. Wait for pullback to demand zone near
                  63,800 before entry.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-high border border-primary-container/30 rounded-xl p-4 flex flex-col gap-3 relative overflow-hidden shadow-[0_0_15px_rgba(0,240,118,0.05)]">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-primary-container"></div>
            <div className="flex items-center gap-2 mb-1">
              <Activity className="text-primary-container" size={18} />
              <h3 className="font-headline-md text-[16px] font-bold text-primary-container uppercase tracking-wide">
                Próxima Oportunidade
              </h3>
            </div>
            <div className="flex justify-between items-center bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary-container/20 flex items-center justify-center text-secondary-container font-bold text-[12px]">
                  SOL
                </div>
                <div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant block">
                    Ativo
                  </span>
                  <span className="font-headline-md text-[16px] font-bold text-on-surface block">
                    SOL/USD
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="font-label-sm text-label-sm text-on-surface-variant block">
                  Confiança
                </span>
                <span className="font-headline-md text-[16px] font-bold text-primary-container block">
                  76%
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2 p-3 bg-surface-container-lowest rounded-lg border border-outline-variant/50">
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Motivos:
              </span>
              <ul className="font-label-sm text-label-sm text-on-surface flex flex-col gap-1.5">
                <li className="flex items-start gap-2">
                  <LineChart className="text-secondary-container" size={14} /> Volume acima da média
                </li>
                <li className="flex items-start gap-2">
                  <Droplets className="text-secondary-container" size={14} /> Possível liquidez próxima
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-surface-container-low border-t border-outline-variant fixed bottom-0 left-64 right-0 flex justify-between items-center h-12 px-6 z-40">
        <div className="flex items-center gap-4">
          <span className="font-label-md text-label-md font-bold text-on-surface">
            © 2024 HUNTER TRADE OS - Precision Grade AI
          </span>
          <div className="h-4 w-px bg-outline-variant mx-2"></div>
          <div className="flex items-center gap-3 hidden lg:flex">
            <span className="text-on-surface-variant text-sm">Quick History:</span>
            <div className="flex items-center gap-2">
              <span className="bg-surface-container-highest px-2 py-0.5 rounded text-on-surface text-xs border border-outline-variant/50 cursor-pointer hover:border-primary-container transition-colors">
                BTC Long (Win)
              </span>
              <span className="bg-surface-container-highest px-2 py-0.5 rounded text-on-surface text-xs border border-outline-variant/50 cursor-pointer hover:border-primary-container transition-colors">
                ETH Alert Setup
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
