"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import AdminSidebar from "@/components/AdminSidebar";
import {
  RefreshCw,
  Clock,
  Flame,
  CookingPot,
  PlusCircle,
  Timer,
  ShoppingBag,
  Bike,
  Hourglass,
  Store,
  ArrowRight,
  CheckCircle2,
  PackageCheck,
  Check,
  CheckCheck,
} from "lucide-react";

interface OrderItem {
  id: string;
  productName: string;
  size: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
  includedSides?: string | null;
  addedSides?: string | null;
  observations?: string | null;
}

interface Order {
  id: string;
  orderNumber: number;
  status: "AGUARDANDO" | "NO_FOGAO" | "PRONTO" | "ENTREGUE" | "CANCELADO";
  total: number;
  deliveryType: "ENTREGA" | "RETIRADA";
  orderOrigin: string;
  addressStreet?: string | null;
  addressNumber?: string | null;
  neighborhood?: string | null;
  customerName: string;
  customerPhone: string;
  paymentMethod: string;
  notes?: string | null;
  createdAt: string;
  items: OrderItem[];
}

interface KdsData {
  orders: Order[];
  metrics: {
    totalAtivos: number;
    aguardandoCount: number;
    noFogaoCount: number;
    prontoCount: number;
    entreguesCount: number;
    marmitasEntreguesHoje: number;
    panelasAtivas: number;
    tempoMedioEspera: number;
    entregadoresDisponiveis: number;
  };
}

export default function KdsPage() {
  const [data, setData] = useState<KdsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<"ALL" | "DELIVERY" | "RETIRADA">("ALL");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [lastSync, setLastSync] = useState(new Date());

  const fetchKds = async () => {
    try {
      const res = await fetch("/api/admin/orders");
      if (res.ok) {
        const json = await res.json();
        setData(json);
        setLastSync(new Date());
      }
    } catch (err) {
      console.error("Erro ao buscar dados do KDS:", err);
    } finally {
      setLoading(false);
    }
  };

  // Polling a cada 5 segundos (Regra da Seção 3 e 7)
  useEffect(() => {
    fetchKds();
    const interval = setInterval(() => {
      fetchKds();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Transição de status do pedido
  const handleUpdateStatus = async (orderId: string, nextStatus: string) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (res.ok) {
        fetchKds();
      } else {
        alert("Erro ao atualizar status do pedido.");
      }
    } catch {
      alert("Erro de conexão com o servidor.");
    } finally {
      setUpdatingId(null);
    }
  };

  const orders = data?.orders || [];
  const filteredOrders = orders.filter((o) => {
    if (filterType === "DELIVERY") return o.deliveryType === "ENTREGA";
    if (filterType === "RETIRADA") return o.deliveryType === "RETIRADA";
    return true;
  });

  const colAguardando = filteredOrders.filter((o) => o.status === "AGUARDANDO");
  const colNoFogao = filteredOrders.filter((o) => o.status === "NO_FOGAO");
  const colPronto = filteredOrders.filter((o) => o.status === "PRONTO");

  return (
    <div className="min-h-screen bg-surface font-body-md text-on-surface antialiased flex">
      <AdminSidebar />

      {/* Main Container deslocado pela largura da sidebar desktop (72 = 18rem) */}
      <div className="pl-72 flex-1 flex flex-col min-w-0">
        {/* Top Header Fixo */}
        <header className="h-20 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/20 z-40 flex items-center justify-between px-8 sticky top-0">
          <div className="flex items-center gap-space-md">
            <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md">
              <RefreshCw className="w-5 h-5 text-tertiary animate-spin" />
              <span>
                Sincronizado às{" "}
                {lastSync.toLocaleTimeString("pt-BR", {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })}{" "}
                • Polling 5s
              </span>
            </div>
          </div>

          <div className="flex items-center gap-space-lg">
            <div className="flex items-center gap-space-xs bg-surface-container-low px-space-md py-space-xs rounded-full border border-outline-variant/30">
              <Clock className="w-4 h-4 text-primary" />
              <span className="font-label-md text-label-md text-on-surface font-bold">
                10h30 às 13h00
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                | Turno Almoço Jaborandi
              </span>
            </div>

            <div className="flex items-center gap-space-sm pl-space-md border-l border-outline-variant/20">
              <div className="flex flex-col text-right">
                <span className="font-label-md text-label-md text-on-surface font-bold">
                  Comissário do Fogão
                </span>
                <span className="font-label-sm text-label-sm text-primary font-bold">
                  Admin Master
                </span>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold shadow-sm">
                <Flame className="w-5 h-5" />
              </div>
            </div>
          </div>
        </header>

        {/* Conteúdo Principal do KDS */}
        <main className="p-8 flex-1 flex flex-col">
          {/* Sub-header Operacional / KDS Controls Bar */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-space-md mb-space-lg">
            <div className="flex flex-col">
              <div className="flex items-center gap-space-sm">
                <span className="inline-flex items-center justify-center p-2.5 rounded-2xl bg-primary text-on-primary shadow-sm">
                  <CookingPot className="w-6 h-6" />
                </span>
                <div>
                  <h1 className="font-headline-md text-headline-md text-on-surface tracking-tight font-bold">
                    Fila de Produção de Pedidos (KDS)
                  </h1>
                  <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-tertiary">
                      Operação Almoço no Fogão a Lenha
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 font-bold text-on-surface">
                      <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                      {data?.metrics.totalAtivos || 0} pedidos ativos
                    </span>
                    <span>•</span>
                    <span className="text-tertiary font-semibold">
                      {colAguardando.length} aguardando
                    </span>
                    <span>•</span>
                    <span className="text-primary font-semibold">
                      {colNoFogao.length} no fogão
                    </span>
                    <span>•</span>
                    <span className="text-secondary font-semibold">
                      {colPronto.length} prontos p/ despacho
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Filtros e Atalho Novo Pedido Balcão */}
            <div className="flex flex-wrap items-center gap-space-sm">
              <div className="flex items-center bg-surface-container-high p-1 rounded-xl shadow-inner border border-outline-variant/30">
                <button
                  onClick={() => setFilterType("ALL")}
                  className={`px-space-md py-1.5 rounded-lg font-label-md text-label-md transition-all cursor-pointer ${
                    filterType === "ALL"
                      ? "bg-surface-container-lowest text-on-surface font-bold shadow-sm"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Todos ({orders.length})
                </button>
                <button
                  onClick={() => setFilterType("DELIVERY")}
                  className={`px-space-md py-1.5 rounded-lg font-label-md text-label-md transition-all cursor-pointer ${
                    filterType === "DELIVERY"
                      ? "bg-surface-container-lowest text-on-surface font-bold shadow-sm"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Delivery
                </button>
                <button
                  onClick={() => setFilterType("RETIRADA")}
                  className={`px-space-md py-1.5 rounded-lg font-label-md text-label-md transition-all cursor-pointer ${
                    filterType === "RETIRADA"
                      ? "bg-surface-container-lowest text-on-surface font-bold shadow-sm"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Balcão / Retirada
                </button>
              </div>

              <Link
                href="/admin/pdv"
                className="h-11 px-space-md rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
              >
                <PlusCircle className="w-5 h-5" />
                <span>Novo Pedido Balcão (PDV)</span>
              </Link>
            </div>
          </div>

          {/* Métricas Rápidas no Topo */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-space-md mb-space-lg">
            <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm flex items-center justify-between border border-outline-variant/30">
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-bold">
                  Tempo Médio Espera
                </span>
                <div className="font-headline-sm text-headline-sm text-on-surface font-bold mt-0.5">
                  {data?.metrics.tempoMedioEspera || 14}{" "}
                  <span className="font-body-sm text-body-sm font-normal text-on-surface-variant">
                    min
                  </span>
                </div>
              </div>
              <div className="h-10 w-10 rounded-full bg-surface-container-high flex items-center justify-center text-tertiary">
                <Timer className="w-5 h-5" />
              </div>
            </div>

            <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm flex items-center justify-between border border-outline-variant/30">
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-bold">
                  Panelas Ativas
                </span>
                <div className="font-headline-sm text-headline-sm text-primary font-bold mt-0.5">
                  {data?.metrics.panelasAtivas || 3}{" "}
                  <span className="font-body-sm text-body-sm font-normal text-on-surface-variant">
                    panelas no fogo
                  </span>
                </div>
              </div>
              <div className="h-10 w-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                <Flame className="w-5 h-5" />
              </div>
            </div>

            <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm flex items-center justify-between border border-outline-variant/30">
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-bold">
                  Marmitas Entregues Hoje
                </span>
                <div className="font-headline-sm text-headline-sm text-secondary font-bold mt-0.5">
                  {data?.metrics.marmitasEntreguesHoje || 0}{" "}
                  <span className="font-body-sm text-body-sm font-normal text-on-surface-variant">
                    unidades
                  </span>
                </div>
              </div>
              <div className="h-10 w-10 rounded-full bg-secondary-container flex items-center justify-center text-secondary">
                <ShoppingBag className="w-5 h-5" />
              </div>
            </div>

            <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm flex items-center justify-between border border-outline-variant/30">
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-bold">
                  Entregadores Disponíveis
                </span>
                <div className="font-headline-sm text-headline-sm text-tertiary font-bold mt-0.5">
                  {data?.metrics.entregadoresDisponiveis || 2}{" "}
                  <span className="font-body-sm text-body-sm font-normal text-on-surface-variant">
                    na base
                  </span>
                </div>
              </div>
              <div className="h-10 w-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary">
                <Bike className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Kanban Board (3 Colunas Operacionais KDS) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg items-start flex-1">
            {/* COLUNA 1: AGUARDANDO MONTAGEM */}
            <div className="flex flex-col bg-surface-container-low rounded-3xl p-space-md shadow-sm border border-outline-variant/30 min-h-[500px]">
              <div className="flex items-center justify-between pb-space-sm mb-space-md border-b border-outline-variant/20">
                <div className="flex items-center gap-space-xs">
                  <Hourglass className="w-5 h-5 text-tertiary" />
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Aguardando
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-md text-label-md font-bold shadow-xs">
                  {colAguardando.length} pedido(s)
                </span>
              </div>

              <div className="flex flex-col gap-space-md">
                {colAguardando.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-col bg-surface-container-lowest rounded-2xl p-space-md shadow-md border border-outline-variant/30 relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-tertiary animate-pulse" />

                    <div className="flex items-start justify-between gap-2 mb-space-xs pt-1">
                      <div className="flex items-center gap-2">
                        <span className="font-title-md text-title-md text-on-surface font-bold">
                          #{order.orderNumber}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm font-bold">
                          {order.orderOrigin || "WEB"}
                        </span>
                      </div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {new Date(order.createdAt).toLocaleTimeString("pt-BR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mb-space-sm">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-surface-container text-on-surface-variant font-label-sm text-label-sm font-bold">
                        {order.deliveryType === "ENTREGA" ? (
                          <Bike className="w-3.5 h-3.5" />
                        ) : (
                          <Store className="w-3.5 h-3.5" />
                        )}
                        {order.deliveryType === "ENTREGA"
                          ? `Delivery • ${order.neighborhood || "Jaborandi"}`
                          : "Retirada Balcão"}
                      </span>
                      <span className="text-on-surface-variant text-body-sm font-semibold truncate">
                        {order.customerName}
                      </span>
                    </div>

                    {/* Itens */}
                    <div className="space-y-2 mb-space-xs">
                      {order.items.map((item) => {
                        let sides: string[] = [];
                        try {
                          if (item.includedSides) sides = JSON.parse(item.includedSides);
                        } catch {
                          // ignora
                        }

                        return (
                          <div
                            key={item.id}
                            className="rounded-xl bg-surface-container-low p-space-sm border border-outline-variant/20"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-label-lg text-label-lg text-on-surface font-bold">
                                {item.quantity}x {item.productName}
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold">
                                Tam {item.size}
                              </span>
                            </div>
                            {sides.length > 0 && (
                              <div className="font-body-sm text-body-sm text-on-surface-variant">
                                <strong className="text-on-surface">Guarnições:</strong>{" "}
                                {sides.join(", ")}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {order.notes && (
                      <div className="p-2 rounded-lg bg-tertiary-fixed/30 text-on-tertiary-fixed font-body-sm text-body-sm font-semibold my-1">
                        OBS: {order.notes}
                      </div>
                    )}

                    {/* Botão Avançar Status */}
                    <button
                      onClick={() => handleUpdateStatus(order.id, "NO_FOGAO")}
                      disabled={updatingId === order.id}
                      className="mt-space-sm w-full py-2.5 px-space-md rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-[0.98]"
                    >
                      <span>Mover para o Fogão</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                {colAguardando.length === 0 && (
                  <div className="text-center py-16 text-on-surface-variant">
                    <CheckCircle2 className="w-10 h-10 mb-1 mx-auto text-on-surface-variant/50" />
                    <p className="font-label-md">Nenhum pedido aguardando montagem.</p>
                  </div>
                )}
              </div>
            </div>

            {/* COLUNA 2: NO FOGÃO A LENHA (EM PREPARO) */}
            <div className="flex flex-col bg-surface-container rounded-3xl p-space-md shadow-md border border-outline-variant/30 min-h-[500px]">
              <div className="flex items-center justify-between pb-space-sm mb-space-md border-b border-outline-variant/20">
                <div className="flex items-center gap-space-xs">
                  <Flame className="w-5 h-5 text-primary animate-pulse" />
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    No Fogão a Lenha
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label-md text-label-md font-bold shadow-xs">
                  {colNoFogao.length} panela(s)
                </span>
              </div>

              <div className="flex flex-col gap-space-md">
                {colNoFogao.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-col bg-surface-container-lowest rounded-2xl p-space-md shadow-md border border-primary/30 relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-primary" />

                    <div className="flex items-start justify-between gap-2 mb-space-xs pt-1">
                      <div className="flex items-center gap-2">
                        <span className="font-title-md text-title-md text-on-surface font-bold">
                          #{order.orderNumber}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-bold">
                          <Flame className="w-3.5 h-3.5" />
                          NO FOGO
                        </span>
                      </div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
                        {new Date(order.createdAt).toLocaleTimeString("pt-BR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mb-space-sm">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-surface-container text-on-surface-variant font-label-sm text-label-sm font-bold">
                        {order.deliveryType === "ENTREGA" ? (
                          <Bike className="w-3.5 h-3.5" />
                        ) : (
                          <Store className="w-3.5 h-3.5" />
                        )}
                        {order.deliveryType === "ENTREGA"
                          ? `Delivery • ${order.neighborhood || "Jaborandi"}`
                          : "Retirada Balcão"}
                      </span>
                      <span className="text-on-surface-variant text-body-sm font-semibold truncate">
                        {order.customerName}
                      </span>
                    </div>

                    {/* Itens com checklist visual */}
                    <div className="space-y-2 mb-space-sm">
                      {order.items.map((item) => {
                        let sides: string[] = [];
                        try {
                          if (item.includedSides) sides = JSON.parse(item.includedSides);
                        } catch {
                          // ignora
                        }

                        return (
                          <div
                            key={item.id}
                            className="p-space-sm rounded-xl bg-surface-container-low border border-outline-variant/20"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-label-md text-label-md text-on-surface font-bold">
                                {item.quantity}x {item.productName} ({item.size})
                              </span>
                              <input
                                type="checkbox"
                                defaultChecked
                                className="h-4 w-4 rounded text-primary accent-primary cursor-pointer"
                                title="Marcar item montado"
                              />
                            </div>
                            {sides.length > 0 && (
                              <div className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1 flex-wrap">
                                {sides.map((side, i) => (
                                  <span
                                    key={i}
                                    className="bg-surface-container px-1.5 py-0.5 rounded text-[11px] font-semibold"
                                  >
                                    {side}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {order.notes && (
                      <div className="p-2 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed font-body-sm text-body-sm font-semibold my-1 shadow-xs">
                        OBS: {order.notes}
                      </div>
                    )}

                    {/* Botão Concluir para Pronto */}
                    <button
                      onClick={() => handleUpdateStatus(order.id, "PRONTO")}
                      disabled={updatingId === order.id}
                      className="w-full py-2.5 px-space-md rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-[0.98]"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Concluir e Despachar</span>
                    </button>
                  </div>
                ))}

                {colNoFogao.length === 0 && (
                  <div className="text-center py-16 text-on-surface-variant">
                    <CookingPot className="w-10 h-10 mb-1 mx-auto text-on-surface-variant/50" />
                    <p className="font-label-md">Nenhuma marmita no fogão no momento.</p>
                  </div>
                )}
              </div>
            </div>

            {/* COLUNA 3: PRONTO / DESPACHO */}
            <div className="flex flex-col bg-surface-container-low rounded-3xl p-space-md shadow-sm border border-outline-variant/30 min-h-[500px]">
              <div className="flex items-center justify-between pb-space-sm mb-space-md border-b border-outline-variant/20">
                <div className="flex items-center gap-space-xs">
                  <PackageCheck className="w-5 h-5 text-secondary" />
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Pronto / Despacho
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md font-bold shadow-xs">
                  {colPronto.length} pronto(s)
                </span>
              </div>

              <div className="flex flex-col gap-space-md">
                {colPronto.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-col bg-surface-container-lowest rounded-2xl p-space-md shadow-sm border border-outline-variant/30 transition-all hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2 mb-space-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-title-md text-title-md text-on-surface font-bold">
                          #{order.orderNumber}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-bold">
                          {order.deliveryType === "ENTREGA"
                            ? "Aguardando Saída"
                            : "Pronto no Balcão"}
                        </span>
                      </div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Total: R$ {order.total.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mb-space-sm">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-surface-container text-on-surface-variant font-label-sm text-label-sm font-bold">
                        <Bike className="w-3.5 h-3.5" />
                        Entregador: <strong>Zé da Horta</strong>
                      </span>
                    </div>

                    {/* Resumo */}
                    <div className="rounded-xl bg-surface-container-low p-space-sm mb-space-xs border border-outline-variant/20">
                      <div className="font-label-md text-label-md text-on-surface font-bold">
                        {order.items.map((i) => `${i.quantity}x ${i.productName}`).join(" + ")}
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant mt-1 flex items-center gap-1">
                        <Check className="w-4 h-4 text-tertiary" />
                        <span>Selada na bolsa térmica da bancada</span>
                      </div>
                    </div>

                    {/* Botão Entregar / Concluir */}
                    <button
                      onClick={() => handleUpdateStatus(order.id, "ENTREGUE")}
                      disabled={updatingId === order.id}
                      className="mt-space-sm w-full py-2.5 px-space-md rounded-xl bg-secondary hover:bg-on-surface-variant text-on-secondary font-label-lg text-label-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-[0.98]"
                    >
                      <CheckCheck className="w-4 h-4" />
                      <span>Marcar como Entregue (+pts cliente)</span>
                    </button>
                  </div>
                ))}

                {colPronto.length === 0 && (
                  <div className="text-center py-16 text-on-surface-variant">
                    <ShoppingBag className="w-10 h-10 mb-1 mx-auto text-on-surface-variant/50" />
                    <p className="font-label-md">Nenhum pedido aguardando despacho.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
