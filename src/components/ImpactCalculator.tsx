import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { USD_TO_ARS_RATE } from '../data/mockData';

export type ProjectModelId = 'biofabrica' | 'infraestructura' | 'tecnologia' | 'energia';
type ScenarioId = 'conservador' | 'base' | 'optimo';

interface ImpactMetricSpec {
  label: string;
  unit: string;
  per1kUsd: number;
  scaleByHorizon?: boolean;
  highlight?: boolean;
  footnote: string;
  formatAsCurrency?: boolean;
}

interface ProjectModelSpec {
  id: ProjectModelId;
  name: string;
  shortLabel: string;
  isEnvironmental: boolean;
  impactPanelTitle: string;
  auditorSpecialty: string;
  baseApr: number;
  aprByScenario: Record<ScenarioId, number>;
  defaultMonths: number;
  escrowTranches: number;
  impactMetrics: [ImpactMetricSpec, ImpactMetricSpec];
  jobsLabel: string;
  jobsFootnote: string;
  jobsPer1kUsd: number;
  summary: string;
}

const PROJECT_MODELS: Record<ProjectModelId, ProjectModelSpec> = {
  biofabrica: {
    id: 'biofabrica',
    name: 'Biofábrica de Bioinsumos',
    shortLabel: 'Biofábrica',
    isEnvironmental: true,
    impactPanelTitle: 'Impacto Ambiental y de Suelo Verificable',
    auditorSpecialty: 'Ing. Agrónomo / Químico Matriculado',
    baseApr: 16.4,
    aprByScenario: {
      conservador: 13.5,
      base: 16.4,
      optimo: 19.2,
    },
    defaultMonths: 18,
    escrowTranches: 4,
    impactMetrics: [
      {
        label: 'Emisiones CO₂e Mitigadas',
        unit: 'ton',
        per1kUsd: 2.4,
        scaleByHorizon: true,
        highlight: true,
        footnote: 'Auditado en hitos técnicos',
      },
      {
        label: 'Suelo regenerado',
        unit: 'ha',
        per1kUsd: 3.8,
        footnote: 'Superficie edáfica alcanzada',
      },
    ],
    jobsLabel: 'Empleo Técnico Impulsado',
    jobsFootnote: 'Trabajo calificado local',
    jobsPer1kUsd: 0.18,
    summary:
      'Producción biotecnológica local con contratos de compra anticipada y liberación contra entrega de lotes fermentados.',
  },
  infraestructura: {
    id: 'infraestructura',
    name: 'Infraestructura & Obras Civiles',
    shortLabel: 'Infraestructura',
    isEnvironmental: false,
    impactPanelTitle: 'Impacto Productivo y Económico Verificable',
    auditorSpecialty: 'Ing. Civil / Industrial Colegiado',
    baseApr: 12.8,
    aprByScenario: {
      conservador: 10.5,
      base: 12.8,
      optimo: 15.0,
    },
    defaultMonths: 24,
    escrowTranches: 5,
    impactMetrics: [
      {
        label: 'Superficie productiva habilitada',
        unit: 'm²',
        per1kUsd: 14.5,
        highlight: true,
        footnote: 'Obra civil y acopio verificado',
      },
      {
        label: 'Proveedores PyME integrados',
        unit: 'pymes',
        per1kUsd: 0.85,
        footnote: 'Cadena de valor regional',
      },
    ],
    jobsLabel: 'Empleo Directo en Obra',
    jobsFootnote: 'Cuadrillas y dirección técnica',
    jobsPer1kUsd: 0.24,
    summary:
      'Naves logísticas modulares y plantas de acopio con garantía real fiduciaria y certificación de avance de obra.',
  },
  tecnologia: {
    id: 'tecnologia',
    name: 'Tecnología, Software & Salud',
    shortLabel: 'Tecnología',
    isEnvironmental: false,
    impactPanelTitle: 'Impacto Productivo y Tecnológico Verificable',
    auditorSpecialty: 'Ing. en Sistemas / Bioingeniero Colegiado',
    baseApr: 18.5,
    aprByScenario: {
      conservador: 14.5,
      base: 18.5,
      optimo: 22.8,
    },
    defaultMonths: 18,
    escrowTranches: 4,
    impactMetrics: [
      {
        label: 'Usuarios / Pacientes Alcanzados',
        unit: 'personas',
        per1kUsd: 42.0,
        scaleByHorizon: true,
        highlight: true,
        footnote: 'Cobertura operativa proyectada',
      },
      {
        label: 'Ahorro / Valor Operativo Anual',
        unit: 'USDC',
        per1kUsd: 380,
        formatAsCurrency: true,
        footnote: 'Eficiencia productiva auditada',
      },
    ],
    jobsLabel: 'Talento I+D Local',
    jobsFootnote: 'Ingeniería y soporte técnico',
    jobsPer1kUsd: 0.21,
    summary:
      'Desarrollo de software crítico, telemedicina o dispositivos médicos con hitos auditados de código, homologación y tracción.',
  },
  energia: {
    id: 'energia',
    name: 'Energía Limpia & Solar Distribuida',
    shortLabel: 'Energía Limpia',
    isEnvironmental: true,
    impactPanelTitle: 'Impacto Energético y Ambiental Verificable',
    auditorSpecialty: 'Ing. Electricista / Ambiental Matriculado',
    baseApr: 14.2,
    aprByScenario: {
      conservador: 12.0,
      base: 14.2,
      optimo: 16.5,
    },
    defaultMonths: 24,
    escrowTranches: 4,
    impactMetrics: [
      {
        label: 'Emisiones CO₂e Evitadas',
        unit: 'ton',
        per1kUsd: 3.1,
        scaleByHorizon: true,
        highlight: true,
        footnote: 'Despacho medido por telemetría',
      },
      {
        label: 'Energía limpia generada/año',
        unit: 'MWh',
        per1kUsd: 4.2,
        footnote: 'Capacidad instalada atribuible',
      },
    ],
    jobsLabel: 'Empleo Técnico Impulsado',
    jobsFootnote: 'Instalación y mantenimiento',
    jobsPer1kUsd: 0.14,
    summary:
      'Generación fotovoltaica para pymes industriales con PPA en dólares y despacho medido por telemetría.',
  },
};

const SCENARIO_LABELS: Record<ScenarioId, { label: string; note: string }> = {
  conservador: { label: 'Conservador', note: 'Demanda moderada · Margen defensivo' },
  base: { label: 'Base Proyectado', note: 'Supuestos auditados de tesis' },
  optimo: { label: 'Óptimo', note: 'Plena capacidad operativa' },
};

const QUICK_AMOUNTS = [500, 1500, 5000, 15000];
const QUICK_HORIZONS = [12, 18, 24, 36];
const BANK_BENCHMARK_APR = 3.5; // Referencia plazo fijo tradicional en USD
const ARS_REF_RATE = USD_TO_ARS_RATE; // Referencia MEP/CBU unificada

interface ImpactCalculatorProps {
  onActionClick?: (modelId: ProjectModelId, amountUSDC: number) => void;
  actionLabel?: string;
}

export const ImpactCalculator: React.FC<ImpactCalculatorProps> = ({
  onActionClick,
  actionLabel = 'Explorar Proyectos Similares',
}) => {
  const [selectedModel, setSelectedModel] = useState<ProjectModelId>('biofabrica');
  const [amountUSDC, setAmountUSDC] = useState<number>(2500);
  const [horizonMonths, setHorizonMonths] = useState<number>(18);
  const [scenario, setScenario] = useState<ScenarioId>('base');
  const [compoundQuarterly, setCompoundQuarterly] = useState<boolean>(true);

  const model = PROJECT_MODELS[selectedModel];
  const effectiveApr = model.aprByScenario[scenario];

  const handleModelChange = (id: ProjectModelId) => {
    setSelectedModel(id);
    setHorizonMonths(PROJECT_MODELS[id].defaultMonths);
  };

  const handleAmountInput = (raw: string) => {
    const parsed = Number(raw.replace(/[^0-9]/g, ''));
    if (Number.isNaN(parsed)) return;
    setAmountUSDC(Math.min(100000, Math.max(0, parsed)));
  };

  const simulation = useMemo(() => {
    const principal = Math.max(100, amountUSDC);
    const annualRate = effectiveApr / 100;
    const bankAnnualRate = BANK_BENCHMARK_APR / 100;
    const step = Math.max(1, Math.round(horizonMonths / 6));

    const timeline: Array<{
      mes: string;
      seedGrow: number;
      tradicional: number;
      capitalBase: number;
    }> = [];

    const calcValueAtMonth = (m: number, rate: number, compound: boolean) => {
      if (m === 0) return principal;
      if (compound) {
        const quarters = m / 3;
        return principal * Math.pow(1 + rate / 4, quarters);
      }
      return principal * (1 + rate * (m / 12));
    };

    for (let m = 0; m <= horizonMonths; m += step) {
      timeline.push({
        mes: m === 0 ? 'Inicio' : `Mes ${m}`,
        seedGrow: Math.round(calcValueAtMonth(m, annualRate, compoundQuarterly)),
        tradicional: Math.round(calcValueAtMonth(m, bankAnnualRate, false)),
        capitalBase: principal,
      });
    }

    if (timeline[timeline.length - 1]?.mes !== `Mes ${horizonMonths}`) {
      timeline.push({
        mes: `Mes ${horizonMonths}`,
        seedGrow: Math.round(calcValueAtMonth(horizonMonths, annualRate, compoundQuarterly)),
        tradicional: Math.round(calcValueAtMonth(horizonMonths, bankAnnualRate, false)),
        capitalBase: principal,
      });
    }

    const finalValue = calcValueAtMonth(horizonMonths, annualRate, compoundQuarterly);
    const bankFinalValue = calcValueAtMonth(horizonMonths, bankAnnualRate, false);
    const netGain = finalValue - principal;
    const roiPercent = (netGain / principal) * 100;
    const bankGain = bankFinalValue - principal;
    const spreadGain = netGain - bankGain;

    const perTrancheAmount = principal / model.escrowTranches;
    const computedMetrics = model.impactMetrics.map((metric) => {
      const factor = metric.scaleByHorizon
        ? (principal / 1000) * (horizonMonths / 12)
        : principal / 1000;
      const value = metric.per1kUsd * factor;
      return {
        ...metric,
        value,
      };
    });
    const jobsCreated = model.jobsPer1kUsd * (principal / 1000);
    const arsEquivalent = principal * ARS_REF_RATE;

    return {
      principal,
      finalValue,
      netGain,
      roiPercent,
      bankFinalValue,
      spreadGain,
      perTrancheAmount,
      computedMetrics,
      jobsCreated,
      arsEquivalent,
      timeline,
    };
  }, [amountUSDC, effectiveApr, horizonMonths, compoundQuarterly, model]);

  return (
    <section
      id="calculadora-impacto"
      aria-labelledby="impact-calc-heading"
      className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 lg:p-10 border border-outline-variant/40 shadow-sm space-y-8"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-outline-variant/30">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
            <span>Simulador Financiero y de Impacto Real</span>
            <span aria-hidden="true">·</span>
            <span>Fideicomiso CCyCN 1666</span>
            <span aria-hidden="true">·</span>
            <span>Base L2 Multi-sig 3/5</span>
          </div>
          <h2
            id="impact-calc-heading"
            className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight text-balance"
          >
            Calculadora de Impacto y Rendimiento Esperado
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Simula el retorno proyectado en USDC, el desbloqueo gradual por hitos auditados y el impacto operativo o ambiental según la vertical del proyecto elegido.
          </p>
        </div>

        {/* Model Selector (Segmented Control) */}
        <div
          role="tablist"
          aria-label="Modelo de proyecto productivo"
          className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1.5 bg-surface-container rounded-2xl border border-outline-variant/30 shrink-0"
        >
          {(Object.keys(PROJECT_MODELS) as ProjectModelId[]).map((id) => {
            const spec = PROJECT_MODELS[id];
            const isActive = selectedModel === id;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleModelChange(id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60'
                }`}
              >
                {spec.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Interactive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Inputs & Model Parameters */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6 bg-surface-container-low rounded-2xl p-6 border border-outline-variant/30">
          <div className="space-y-6">
            {/* Active Model Context */}
            <div className="pb-4 border-b border-outline-variant/30 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold text-on-surface">{model.name}</h3>
                <span className="font-mono tabular-nums text-xs font-bold text-secondary">
                  {effectiveApr.toFixed(1)}% TNA est.
                </span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">{model.summary}</p>
              <div className="text-[11px] text-outline pt-1">
                Perito habilitado: <span className="font-semibold text-on-surface">{model.auditorSpecialty}</span>
              </div>
            </div>

            {/* Capital Input */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="calc-amount-input" className="text-xs font-bold text-on-surface">
                  Capital a Aportar (USDC)
                </label>
                <span className="font-mono tabular-nums text-[11px] text-outline">
                  ≈ ARS ${simulation.arsEquivalent.toLocaleString('es-AR')} vía CBU
                </span>
              </div>

              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-outline">
                  $
                </span>
                <input
                  id="calc-amount-input"
                  type="text"
                  inputMode="numeric"
                  value={amountUSDC.toLocaleString('en-US')}
                  onChange={(e) => handleAmountInput(e.target.value)}
                  className="w-full pl-8 pr-16 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/50 font-mono tabular-nums text-base font-extrabold text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-outline">
                  USDC
                </span>
              </div>

              <input
                type="range"
                aria-label="Deslizador de capital en USDC"
                min={100}
                max={25000}
                step={100}
                value={Math.min(25000, Math.max(100, amountUSDC))}
                onChange={(e) => setAmountUSDC(Number(e.target.value))}
                className="w-full accent-[#006c48] cursor-pointer"
              />

              <div className="grid grid-cols-4 gap-2">
                {QUICK_AMOUNTS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmountUSDC(preset)}
                    className={`py-1.5 px-2 rounded-lg font-mono tabular-nums text-xs font-bold border transition-colors whitespace-nowrap cursor-pointer ${
                      amountUSDC === preset
                        ? 'bg-primary-fixed text-primary border-secondary/40'
                        : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/30 hover:border-outline'
                    }`}
                  >
                    ${preset.toLocaleString('en-US')}
                  </button>
                ))}
              </div>
            </div>

            {/* Horizon Input */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-on-surface">Horizonte del Proyecto</span>
                <span className="font-mono tabular-nums text-xs font-bold text-primary">
                  {horizonMonths} meses
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {QUICK_HORIZONS.map((months) => (
                  <button
                    key={months}
                    type="button"
                    onClick={() => setHorizonMonths(months)}
                    className={`py-1.5 px-2 rounded-lg font-mono tabular-nums text-xs font-bold border transition-colors whitespace-nowrap cursor-pointer ${
                      horizonMonths === months
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/30 hover:border-outline'
                    }`}
                  >
                    {months}m
                  </button>
                ))}
              </div>
            </div>

            {/* Scenario Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-on-surface">Escenario Operativo</span>
                <span className="text-[11px] text-outline">{SCENARIO_LABELS[scenario].note}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(SCENARIO_LABELS) as ScenarioId[]).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => setScenario(sc)}
                    className={`py-2 px-2 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap cursor-pointer ${
                      scenario === sc
                        ? 'bg-secondary text-on-secondary border-secondary'
                        : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/30 hover:border-outline'
                    }`}
                  >
                    {SCENARIO_LABELS[sc].label}
                  </button>
                ))}
              </div>
            </div>

            {/* Compound Toggle */}
            <div className="flex items-center justify-between pt-2 border-t border-outline-variant/30">
              <div>
                <div className="text-xs font-bold text-on-surface">Reinversión Trimestral</div>
                <div className="text-[11px] text-outline">
                  Capitaliza utilidades en nuevas cuotas-parte del fideicomiso
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={compoundQuarterly}
                onClick={() => setCompoundQuarterly(!compoundQuarterly)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                  compoundQuarterly ? 'bg-secondary' : 'bg-surface-container-highest'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ${
                    compoundQuarterly ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Primary Action Button */}
          {onActionClick && (
            <button
              type="button"
              onClick={() => onActionClick(selectedModel, simulation.principal)}
              className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-bold text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shadow-xs"
            >
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
              <span>{actionLabel}</span>
            </button>
          )}
        </div>

        {/* Right Column: Live Financial & Impact Output */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          {/* Top KPI Strip (Clean hairline grid, no nested shadow boxes) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-outline-variant/30 rounded-2xl border border-outline-variant/40 bg-surface-container-low/50">
            <div className="p-5 space-y-1">
              <div className="text-xs font-semibold text-outline">Capital Final Estimado</div>
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-black text-primary">
                ${Math.round(simulation.finalValue).toLocaleString('en-US')}
                <span className="text-xs font-bold text-outline ml-1">USDC</span>
              </div>
              <div className="text-[11px] font-mono tabular-nums text-secondary font-bold">
                +${Math.round(simulation.netGain).toLocaleString('en-US')} ganancia ({simulation.roiPercent.toFixed(1)}% ROI)
              </div>
            </div>

            <div className="p-5 space-y-1">
              <div className="text-xs font-semibold text-outline">Ventaja vs. Plazo Fijo USD</div>
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-black text-secondary">
                +${Math.round(simulation.spreadGain).toLocaleString('en-US')}
              </div>
              <div className="text-[11px] text-outline font-mono tabular-nums">
                Banco ({BANK_BENCHMARK_APR}% anual): ${Math.round(simulation.bankFinalValue).toLocaleString('en-US')} USDC
              </div>
            </div>

            <div className="p-5 space-y-1">
              <div className="text-xs font-semibold text-outline">Custodia por Tramo Escrow</div>
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-black text-on-surface">
                ${Math.round(simulation.perTrancheAmount).toLocaleString('en-US')}
              </div>
              <div className="text-[11px] text-outline font-mono tabular-nums">
                {model.escrowTranches} hitos auditados · Firma 3/5
              </div>
            </div>
          </div>

          {/* Interactive Recharts Comparison Curve */}
          <div className="rounded-2xl border border-outline-variant/40 p-5 space-y-4 bg-surface-container-lowest">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-extrabold text-on-surface">
                  Curva de Retorno Proyectado ({horizonMonths} meses)
                </h4>
                <p className="text-xs text-outline">
                  Seed &amp; Grow ({effectiveApr.toFixed(1)}% TNA) frente a renta bancaria tradicional ({BANK_BENCHMARK_APR}% TNA)
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-semibold">
                <span className="flex items-center gap-1.5 text-primary">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#006c48]" />
                  Seed &amp; Grow
                </span>
                <span className="flex items-center gap-1.5 text-outline">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#a5a9a6]" />
                  Plazo Fijo USD
                </span>
              </div>
            </div>

            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={simulation.timeline} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="seedGrowReturnGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#006c48" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#006c48" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2ddd6" vertical={false} />
                  <XAxis
                    dataKey="mes"
                    tick={{ fontSize: 11, fill: '#717973' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#717973' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `$${Number(v).toLocaleString('en-US')}`}
                    width={64}
                  />
                  <Tooltip
                    formatter={(value: any, name: any) => [
                      `$${Number(value).toLocaleString('en-US')} USDC`,
                      name === 'seedGrow' ? 'Seed & Grow (Auditado)' : 'Plazo Fijo USD',
                    ]}
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      borderRadius: '12px',
                      border: '1px solid #c1c8c2',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="seedGrow"
                    stroke="#006c48"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#seedGrowReturnGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="tradicional"
                    stroke="#8d948f"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    fillOpacity={0}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Verifiable Real-Economy Impact Metrics */}
          <div className="rounded-2xl bg-[#012d1d] text-white p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/15 pb-3">
              <div className="text-xs font-bold text-[#92f7c3]">
                {model.impactPanelTitle}
              </div>
              <div className="text-[11px] text-white/75 font-mono tabular-nums">
                Base: ${simulation.principal.toLocaleString('en-US')} USDC · {horizonMonths} meses
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {simulation.computedMetrics.map((metric) => {
                const formattedValue = metric.formatAsCurrency
                  ? `$${Math.round(metric.value).toLocaleString('en-US')} ${metric.unit}`
                  : metric.value >= 100
                  ? `${Math.round(metric.value).toLocaleString('en-US')} ${metric.unit}`
                  : `${metric.value.toFixed(1)} ${metric.unit}`;

                return (
                  <div key={metric.label} className="space-y-1">
                    <div className="text-[11px] text-white/75">{metric.label}</div>
                    <div
                      className={`font-mono tabular-nums text-xl font-extrabold ${
                        metric.highlight ? 'text-[#92f7c3]' : 'text-white'
                      }`}
                    >
                      {formattedValue}
                    </div>
                    <div className="text-[11px] text-white/65">{metric.footnote}</div>
                  </div>
                );
              })}

              <div className="space-y-1">
                <div className="text-[11px] text-white/75">{model.jobsLabel}</div>
                <div className="font-mono tabular-nums text-xl font-extrabold text-white">
                  {simulation.jobsCreated < 1
                    ? `${Math.max(1, Math.round(simulation.jobsCreated * 12))} meses-pers.`
                    : `${simulation.jobsCreated.toFixed(1)} puestos`}
                </div>
                <div className="text-[11px] text-white/65">{model.jobsFootnote}</div>
              </div>
            </div>

            <p className="text-[11px] text-white/65 leading-relaxed pt-1">
              {model.isEnvironmental
                ? 'Nota metodológica: las métricas ambientales (CO₂e, suelo o energía limpia) aplican únicamente a proyectos ecológicos o energéticos y se verifican mediante dictamen pericial antes de cada desembolso.'
                : 'Nota metodológica: este modelo mide capacidad productiva, cobertura operativa y empleo directo (sin métricas ambientales forzadas). Las proyecciones no constituyen oferta pública ni garantía de rendimiento fijo.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
