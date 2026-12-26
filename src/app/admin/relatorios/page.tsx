"use client";

import React, { useState, useEffect } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import {
  BarChart3,
  Clock,
  RefreshCw,
  Banknote,
  TrendingUp,
  ShoppingBag,
  Coins,
  ArrowUp,
  CheckCircle2,
  Flame,
  Radio,
  Smartphone,
  Store,
  MessageSquare,
  CookingPot,
  Star,
  Lightbulb,
  Trash2,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

interface ReportData {
  period: string;
  kpis: {
    grossRevenue: number;
    totalOrders: number;
    averageTicket: number;
    avgDispatchMinutes: number;
    dailyTarget: number;
  };
  hourlyChart: { hour: string; pedidos: number; capacidade: number }[];
  channels: { name: string; key: string; count: number; pct: number }[];
  paymentMethods: { name: string; pct: number; count: number }[];
  topDishes: { name: string; quantity: number; revenue: number; pct: number }[];
  favoriteSides: { name: string; pct: number }[];
}

export default function AdminRelatoriosPage() {
  const [data, setData] = useState<ReportData | null>(null);
  const [period, setPeriod] = useState<"today" | "yesterday" | "7days" | "month">("today");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchReports = async (selectedPeriod = period) => {
    setRefreshing(true);
    try {
      const res = await fetch(`/api/admin/reports?period=${selectedPeriod}`);
      if (res.ok) {
        const reportJson = await res.json();
        setData(reportJson);
      }
    } catch (err) {
      console.error("Erro ao carregar relatórios:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchReports(period);
  }, [period]);

  const targetPercentage = data
    ? Math.min(100, Math.round((data.kpis.totalOrders / data.kpis.dailyTarget) * 100))
    : 92;

  return (
    <div className="flex min-h-screen bg-surface">
      <AdminSidebar />

      <div className="pl-72 flex flex-col flex-1 min-w-0">
        {/* Top Header */}
        <header className="h-16 px-gutter-lg flex items-center justify-between bg-surface-container-lowest/90 backdrop-blur-xl border-b border-surface-container shadow-sm sticky top-0 z-30">
          <div className="flex items-center gap-space-lg">
            <div className="flex items-center gap-space-xs text-on-surface-variant">
              <BarChart3 className="w-5 h-5 text-primary" />
              <span className="font-body-sm text-body-sm font-semibold">Relatórios Gerenciais &amp; Inteligência</span>
            </div>
            <div className="hidden md:flex items-center gap-space-xs bg-surface-container-high px-space-sm py-1 rounded-full text-on-surface-variant">
              <Clock className="w-4 h-4" />
              <span className="font-label-md text-label-md">Turno Almoço: 11h42</span>
            </div>
          </div>
          <div className="flex items-center gap-space-md">
            <div className="flex items-center gap-2 pl-space-sm">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-primary animate-pulse"></span>
              <span className="font-label-sm text-label-sm text-primary font-bold">Dados Sincronizados</span>
            </div>
          </div>
        </header>

        <main className="w-full pt-4 bg-surface pb-16">
          <div className="p-gutter-lg max-w-[1500px] w-full flex flex-col gap-space-lg">
            {/* Top Bar: Title & Primary Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md bg-surface-container-low p-space-lg rounded-xl shadow-sm border border-surface-container">
              <div className="flex flex-col">
                <div className="flex items-center gap-space-xs text-primary font-bold">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary">
                    Painel do Administrador
                  </span>
                </div>
                <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold">
                  Dashboard &amp; Desempenho do Almoço
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Visão tática e financeira da cozinha pantaneira em tempo real.
                </p>
              </div>

              {/* Controls & Filter Pill Group */}
              <div className="flex flex-wrap items-center gap-space-sm">
                <div className="flex items-center bg-surface-container-highest p-1 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setPeriod("today")}
                    className={`px-space-md py-1.5 rounded font-label-md text-label-md transition-all ${
                      period === "today"
                        ? "bg-primary text-on-primary font-bold shadow-sm"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    Hoje (Almoço)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPeriod("yesterday")}
                    className={`px-space-md py-1.5 rounded font-label-md text-label-md transition-all ${
                      period === "yesterday"
                        ? "bg-primary text-on-primary font-bold shadow-sm"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    Ontem
                  </button>
                  <button
                    type="button"
                    onClick={() => setPeriod("7days")}
                    className={`px-space-md py-1.5 rounded font-label-md text-label-md transition-all ${
                      period === "7days"
                        ? "bg-primary text-on-primary font-bold shadow-sm"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    Últimos 7 Dias
                  </button>
                  <button
                    type="button"
                    onClick={() => setPeriod("month")}
                    className={`px-space-md py-1.5 rounded font-label-md text-label-md transition-all ${
                      period === "month"
                        ? "bg-primary text-on-primary font-bold shadow-sm"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    Mês Atual
                  </button>
                </div>

                <div className="flex items-center gap-space-xs">
                  <button
                    type="button"
                    onClick={() => fetchReports()}
                    className="flex items-center gap-space-xs px-space-md py-2.5 bg-surface-container-highest hover:bg-surface-variant text-on-surface rounded-lg font-label-md text-label-md transition-all font-semibold cursor-pointer"
                  >
                    <RefreshCw className={`w-4 h-4 text-primary ${refreshing ? "animate-spin" : ""}`} />
                    <span>Atualizar</span>
                  </button>
                </div>
              </div>
            </div>

            {loading || !data ? (
              <div className="py-16 text-center text-on-surface-variant font-body-lg">
                Calculando indicadores e curva de pedidos...
              </div>
            ) : (
              <>
                {/* 4 Major KPIs Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md">
                  {/* Card 1: Faturamento */}
                  <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden border border-surface-container group">
                    <div className="flex items-center justify-between">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold">
                        Faturamento Bruto
                      </span>
                      <span className="w-8 h-8 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                        <Banknote className="w-5 h-5" />
                      </span>
                    </div>
                    <div className="my-space-sm">
                      <div className="font-headline-lg text-headline-lg text-on-surface font-extrabold">
                        R$ {data.kpis.grossRevenue.toFixed(2).replace(".", ",")}
                      </div>
                      <div className="flex items-center gap-1 text-primary pt-1 font-bold">
                        <TrendingUp className="w-4 h-4" />
                        <span className="font-label-md text-label-md">+14%</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant ml-1 font-normal">
                          vs período anterior
                        </span>
                      </div>
                    </div>
                    <div className="pt-space-xs flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm border-t border-surface-container">
                      <span>Projeção Fechamento:</span>
                      <strong className="text-on-surface font-label-md text-label-md">
                        R$ {(data.kpis.grossRevenue * 1.12).toFixed(2).replace(".", ",")}
                      </strong>
                    </div>
                  </div>

                  {/* Card 2: Marmitas Pedidas */}
                  <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden border border-surface-container group">
                    <div className="flex items-center justify-between">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold">
                        Total de Pedidos Feitos
                      </span>
                      <span className="w-8 h-8 rounded-lg bg-tertiary-fixed flex items-center justify-center text-tertiary">
                        <ShoppingBag className="w-5 h-5" />
                      </span>
                    </div>
                    <div className="my-space-sm">
                      <div className="font-headline-lg text-headline-lg text-on-surface font-extrabold">
                        {data.kpis.totalOrders}{" "}
                        <span className="font-title-md text-title-md text-on-surface-variant font-normal">
                          marmitas
                        </span>
                      </div>
                      <div className="w-full bg-surface-container-high h-2 rounded-full mt-2 overflow-hidden">
                        <div
                          className="bg-tertiary-container h-full rounded-full transition-all duration-700"
                          style={{ width: `${targetPercentage}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="pt-space-xs flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm border-t border-surface-container">
                      <span>Meta diária: <strong>{data.kpis.dailyTarget} un</strong></span>
                      <span className="font-label-md text-label-md text-tertiary font-bold">
                        {targetPercentage}% atingido
                      </span>
                    </div>
                  </div>

                  {/* Card 3: Ticket Médio */}
                  <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden border border-surface-container group">
                    <div className="flex items-center justify-between">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold">
                        Ticket Médio Geral
                      </span>
                      <span className="w-8 h-8 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary">
                        <Coins className="w-5 h-5" />
                      </span>
                    </div>
                    <div className="my-space-sm">
                      <div className="font-headline-lg text-headline-lg text-on-surface font-extrabold">
                        R$ {data.kpis.averageTicket.toFixed(2).replace(".", ",")}
                      </div>
                      <div className="flex items-center gap-1 text-primary pt-1 font-bold">
                        <ArrowUp className="w-4 h-4" />
                        <span className="font-label-md text-label-md">+R$ 3,20</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant ml-1 font-normal">
                          vs semana anterior
                        </span>
                      </div>
                    </div>
                    <div className="pt-space-xs flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm border-t border-surface-container">
                      <span>Gasto Médio p/ Balcão:</span>
                      <strong className="text-on-surface font-label-md text-label-md">R$ 39,50</strong>
                    </div>
                  </div>

                  {/* Card 4: Tempo Expedição */}
                  <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden border border-surface-container group">
                    <div className="flex items-center justify-between">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold">
                        Tempo Médio de Despacho
                      </span>
                      <span className="w-8 h-8 rounded-lg bg-secondary-container flex items-center justify-center text-primary-container">
                        <Clock className="w-5 h-5" />
                      </span>
                    </div>
                    <div className="my-space-sm">
                      <div className="font-headline-lg text-headline-lg text-on-surface font-extrabold">
                        {data.kpis.avgDispatchMinutes}{" "}
                        <span className="font-title-md text-title-md text-on-surface-variant font-normal">
                          min
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-tertiary-container pt-1 font-bold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="font-label-md text-label-md">Pico Ótimo</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant ml-1 font-normal">
                          (Meta &lt; 15 min)
                        </span>
                      </div>
                    </div>
                    <div className="pt-space-xs flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm border-t border-surface-container">
                      <span>Tempo de montagem:</span>
                      <strong className="text-on-surface font-label-md text-label-md">~3 min/prato</strong>
                    </div>
                  </div>
                </div>

                {/* Main Analytics Grid: Hourly Curve & Distribution */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
                  {/* Chart Column: Hourly Sales Volume Curve (8 cols) */}
                  <div className="lg:col-span-8 bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between border border-surface-container">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs pb-space-md border-b border-surface-container">
                      <div className="flex flex-col">
                        <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                          Curva de Pedidos por Horário
                        </h2>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Pico de pedidos concentrado entre 11h15 e 12h30 (Máxima às 11h45).
                        </p>
                      </div>
                      <div className="flex items-center gap-space-sm text-on-surface-variant font-label-sm text-label-sm">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-3 h-3 rounded-full bg-primary inline-block"></span> Marmitas Pedidas
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-3 h-3 rounded-full bg-tertiary-fixed-dim inline-block"></span> Capacidade Fogão
                        </span>
                      </div>
                    </div>

                    {/* Gráfico Recharts Interativo */}
                    <div className="w-full h-72 pt-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data.hourlyChart} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="curveGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#D9531E" stopOpacity={0.4} />
                              <stop offset="95%" stopColor="#D9531E" stopOpacity={0.0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e2dc" />
                          <XAxis dataKey="hour" stroke="#8d7168" fontSize={12} tickLine={false} />
                          <YAxis stroke="#8d7168" fontSize={12} tickLine={false} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#31312d",
                              borderRadius: "8px",
                              color: "#fff",
                              border: "none",
                              fontSize: "12px",
                              fontWeight: "bold",
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="pedidos"
                            stroke="#D9531E"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#curveGradient)"
                            name="Marmitas"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="mt-space-md p-space-sm bg-surface-container-low rounded-lg flex items-center justify-between border border-surface-container">
                      <div className="flex items-center gap-space-xs text-on-surface">
                        <Flame className="w-4 h-4 text-primary" />
                        <span className="font-body-sm text-body-sm">
                          Maior concentração de calor e despacho: <strong>11h15 - 12h15</strong> com alto volume no KDS.
                        </span>
                      </div>
                      <span className="font-label-sm text-label-sm bg-secondary-fixed text-on-secondary-fixed font-bold px-2 py-0.5 rounded">
                        ALTA EFICIÊNCIA
                      </span>
                    </div>
                  </div>

                  {/* Channels & Payments Donut Summary (4 cols) */}
                  <div className="lg:col-span-4 flex flex-col gap-space-md">
                    {/* Channels Breakdown */}
                    <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between h-full border border-surface-container">
                      <div className="flex items-center justify-between">
                        <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Canais de Entrada</h3>
                        <Radio className="w-5 h-5 text-on-surface-variant" />
                      </div>

                      <div className="my-space-md flex flex-col gap-space-sm">
                        {data.channels.map((ch) => (
                          <div key={ch.key}>
                            <div className="flex items-center justify-between font-label-md text-label-md pb-1">
                              <span className="flex items-center gap-1.5 text-on-surface font-semibold">
                                {ch.key === "APP" ? (
                                  <Smartphone className="w-4 h-4 text-primary" />
                                ) : ch.key === "COUNTER" ? (
                                  <Store className="w-4 h-4 text-primary" />
                                ) : (
                                  <MessageSquare className="w-4 h-4 text-primary" />
                                )}
                                {ch.name}
                              </span>
                              <span className="font-bold text-primary">
                                {ch.pct}% <span className="font-normal text-on-surface-variant text-body-sm">({ch.count} ped)</span>
                              </span>
                            </div>
                            <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  ch.key === "APP" ? "bg-primary" : ch.key === "COUNTER" ? "bg-tertiary" : "bg-secondary"
                                }`}
                                style={{ width: `${ch.pct}%` }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Forms of Payment */}
                      <div className="pt-space-sm bg-surface-container-low p-space-sm rounded-lg flex flex-col gap-space-xs border border-surface-container">
                        <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold">
                          Formas de Pagamento
                        </span>
                        {data.paymentMethods.map((pm) => (
                          <div key={pm.name} className="flex items-center justify-between font-body-sm text-body-sm">
                            <span className="flex items-center gap-1">
                              <span className="w-2.5 h-2.5 rounded-full bg-primary"></span> {pm.name}
                            </span>
                            <strong className="font-label-md text-label-md text-on-surface">{pm.pct}%</strong>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ranking dos Pratos Mais Vendidos & Guarnições */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
                  {/* Top Pratos do Dia (8 cols) */}
                  <div className="lg:col-span-8 bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between border border-surface-container">
                    <div className="flex items-center justify-between pb-space-sm border-b border-surface-container">
                      <div>
                        <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                          Ranking dos Pratos Mais Vendidos
                        </h2>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Desempenho por receita e quantidade no fogão pantaneiro.
                        </p>
                      </div>
                      <span className="bg-surface-container px-space-sm py-1 rounded text-on-surface-variant font-label-sm text-label-sm font-semibold">
                        {data.kpis.totalOrders} MARMITAS TOTAIS
                      </span>
                    </div>

                    <div className="flex flex-col gap-space-md mt-space-sm">
                      {data.topDishes.map((dish, idx) => (
                        <div
                          key={dish.name}
                          className="p-space-md bg-surface-container-low rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md hover:bg-surface-container transition-colors border border-surface-container"
                        >
                          <div className="flex items-center gap-space-md min-w-0">
                            <div
                              className={`w-12 h-12 rounded-lg flex items-center justify-center font-headline-sm text-headline-sm font-bold shadow-sm shrink-0 ${
                                idx === 0
                                  ? "bg-primary text-on-primary"
                                  : idx === 1
                                  ? "bg-tertiary-container text-on-tertiary-container"
                                  : "bg-surface-variant text-on-surface"
                              }`}
                            >
                              {idx + 1}º
                            </div>
                            <div className="min-w-0 flex flex-col">
                              <div className="flex items-center gap-space-xs">
                                <h4 className="font-title-md text-title-md text-on-surface font-bold truncate">
                                  {dish.name}
                                </h4>
                                {idx === 0 && (
                                  <span className="bg-primary-fixed text-on-primary-fixed text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                                    Carro Chefe
                                  </span>
                                )}
                              </div>
                              <span className="font-body-sm text-body-sm text-on-surface-variant">
                                {dish.quantity} unidades vendidas • {dish.pct}% do total
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-space-lg w-full md:w-auto justify-between md:justify-end">
                            <div className="w-32 hidden sm:block">
                              <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
                                <div className="bg-primary h-full rounded-full" style={{ width: `${dish.pct}%` }}></div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-title-md text-title-md font-bold text-on-surface">
                                R$ {dish.revenue.toFixed(2).replace(".", ",")}
                              </div>
                              <span className="font-label-sm text-label-sm text-on-surface-variant">
                                Preço Médio: R$ {(dish.revenue / Math.max(1, dish.quantity)).toFixed(2).replace(".", ",")}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Guarnições & Complementos Mais Escolhidos (4 cols) */}
                  <div className="lg:col-span-4 bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between border border-surface-container">
                    <div className="flex items-center justify-between pb-space-sm border-b border-surface-container">
                      <div>
                        <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Guarnições Mais Pedidas</h3>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Preferência do cliente ao montar a marmita.
                        </p>
                      </div>
                      <CookingPot className="w-5 h-5 text-primary" />
                    </div>

                    <div className="flex flex-col gap-space-md my-space-sm">
                      {data.favoriteSides.map((side) => (
                        <div key={side.name}>
                          <div className="flex justify-between items-center font-label-md text-label-md mb-1">
                            <span className="text-on-surface font-bold flex items-center gap-1.5">
                              <Star className="w-4 h-4 text-tertiary fill-tertiary" />
                              {side.name}
                            </span>
                            <span className="text-primary font-bold">{side.pct}% dos pedidos</span>
                          </div>
                          <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                            <div className="bg-primary h-full rounded-full" style={{ width: `${side.pct}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-surface-container-low p-space-sm rounded-lg flex items-center gap-space-sm mt-space-sm border border-surface-container">
                      <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center shrink-0">
                        <Lightbulb className="w-5 h-5 text-on-tertiary-fixed" />
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        <strong>Dica do Chefe:</strong> Aumentar o lote de Mandioca Amanteigada para +15kg no turno de amanhã para evitar escassez antes das 12h30.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Operational Bottom Bar */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
                  <div className="bg-surface-container-low p-space-md rounded-xl flex items-center justify-between border border-surface-container">
                    <div className="flex items-center gap-space-md">
                      <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-primary">
                        <Trash2 className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold">
                          Índice de Quebra / Desperdício
                        </span>
                        <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                          1,2%{" "}
                          <span className="font-body-sm text-body-sm text-tertiary-container font-normal">
                            (Excelente para Fogão a Lenha)
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-surface-container-low p-space-md rounded-xl flex items-center justify-between border border-surface-container">
                    <div className="flex items-center gap-space-md">
                      <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-primary">
                        <Flame className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold">
                          Eficiência Térmica da Lenha
                        </span>
                        <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                          94,8%{" "}
                          <span className="font-body-sm text-body-sm text-primary font-normal">
                            (Calor Constante)
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-surface-container-low p-space-md rounded-xl flex items-center justify-between border border-surface-container">
                    <div className="flex items-center gap-space-md">
                      <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-tertiary">
                        <Star className="w-5 h-5 fill-tertiary text-tertiary" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold">
                          Avaliação Média Comitiva
                        </span>
                        <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                          4,9 ★{" "}
                          <span className="font-body-sm text-body-sm text-on-surface-variant font-normal">
                            (120 avaliações)
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
