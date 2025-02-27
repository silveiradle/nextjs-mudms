import { NextRequest, NextResponse } from "next/server";
import { dangerFlags } from "./utils/dangerFlags";

// 🔹 Lista de IPs banidos temporariamente
const bannedIpsWithTime = new Map<string, number>();
const BAN_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 dias

export function middleware(req: NextRequest) {
  const clientIp =
    req.headers.get("x-forwarded-for") || req.ip || "IP desconhecido";
  const requestedRoute = req.nextUrl.pathname;

  console.log(`[LOG] Acesso detectado: ${clientIp} -> ${requestedRoute}`);

  // 🚨 Proteção: Se IP estiver banido, bloqueia a requisição
  if (bannedIpsWithTime.has(clientIp)) {
    const banTimestamp = bannedIpsWithTime.get(clientIp) || 0;
    const currentTime = Date.now();

    if (currentTime - banTimestamp < BAN_DURATION) {
      console.log(
        `[BLOCKED] Tentativa de acesso bloqueada - IP banido: ${clientIp}`
      );
      return NextResponse.json(
        { error: "Acesso negado. Você foi banido." },
        { status: 403 }
      );
    } else {
      bannedIpsWithTime.delete(clientIp); // 🔹 Remove IPs que já passaram do tempo de banimento
    }
  }

  // 🚨 Proteção: Bloqueio contra tentativas de mineração de criptomoedas
  const miningHeaders = ["mining.subscribe", "eth_submitLogin"];
  for (const header of miningHeaders) {
    if (req.headers.get(header)) {
      console.log(`[BAN] Mineração detectada: ${clientIp}`);
      bannedIpsWithTime.set(clientIp, Date.now());
      return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
    }
  }

  // 🚨 Proteção: Bloqueio de rotas suspeitas
  if (dangerFlags.includes(requestedRoute)) {
    console.log(`[BAN] IP banido por acessar ${requestedRoute}: ${clientIp}`);
    bannedIpsWithTime.set(clientIp, Date.now());
    return NextResponse.json(
      { error: "Você foi banido por comportamento suspeito." },
      { status: 403 }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
