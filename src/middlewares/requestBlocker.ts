import { NextRequest, NextResponse } from "next/server";

// Lista de IPs banidos (pode ser substituído por Redis, banco de dados, etc.)
const bannedIps = new Set<string>();

// Rotas que queremos bloquear acessos suspeitos
const suspiciousRoutes = [
  "/api/ban", 
  "/api/suspicious",
  "/api/attack"
];

export function requestBlocker(req: NextRequest): NextResponse | null {
  const clientIp = req.headers.get("x-forwarded-for") || "IP desconhecido";
  const requestedRoute = req.nextUrl.pathname;

  // 🔹 Se o IP estiver banido, bloqueia a requisição
  if (bannedIps.has(clientIp)) {
    console.log(`[BLOCKED] Tentativa de acesso bloqueada: ${clientIp}`);
    return NextResponse.json(
      { error: "Acesso negado. Você foi banido." },
      { status: 403 }
    );
  }

  // 🔹 Se a rota estiver na lista suspeita, adiciona o IP na lista de banidos
  if (suspiciousRoutes.includes(requestedRoute)) {
    console.log(`[BAN] IP banido por acessar ${requestedRoute}: ${clientIp}`);
    bannedIps.add(clientIp);
  }

  return null; // Requisição permitida
}
