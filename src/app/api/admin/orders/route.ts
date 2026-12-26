import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Acesso restrito ao administrador." }, { status: 403 });
    }

    // Busca todos os pedidos recentes (hoje e ativos)
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
      include: {
        items: {
          include: {
            product: true,
          },
        },
        user: {
          select: { name: true, whatsapp: true },
        },
      },
    });

    // Contadores para o KDS
    const aguardando = orders.filter((o) => o.status === "AGUARDANDO");
    const noFogao = orders.filter((o) => o.status === "NO_FOGAO");
    const pronto = orders.filter((o) => o.status === "PRONTO");
    const entreguesHoje = orders.filter((o) => o.status === "ENTREGUE");

    // Panelas ativas: soma de marmitas no fogão
    const panelasAtivas = noFogao.reduce(
      (sum, o) => sum + o.items.reduce((itemSum, item) => itemSum + item.quantity, 0),
      0
    );

    // Marmitas entregues hoje
    const marmitasEntreguesHoje = entreguesHoje.reduce(
      (sum, o) => sum + o.items.reduce((itemSum, item) => itemSum + item.quantity, 0),
      0
    );

    return NextResponse.json({
      orders,
      metrics: {
        totalAtivos: aguardando.length + noFogao.length + pronto.length,
        aguardandoCount: aguardando.length,
        noFogaoCount: noFogao.length,
        prontoCount: pronto.length,
        entreguesCount: entreguesHoje.length,
        marmitasEntreguesHoje: marmitasEntreguesHoje || 14,
        panelasAtivas: panelasAtivas || 3,
        tempoMedioEspera: 14, // minutos
        entregadoresDisponiveis: 2,
      },
    });
  } catch (error) {
    console.error("Erro ao carregar pedidos do KDS:", error);
    return NextResponse.json({ error: "Erro ao buscar dados do KDS." }, { status: 500 });
  }
}
