import { NextRequest, NextResponse } from "next/server";
import { dangerFlags } from "./utils/dangerFlags";

// 🔹 Lista de IPs banidos temporariamente
const bannedIpsWithTime = new Map<string, number>();
const BAN_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 dias

// 🔹 Lista para limitar requisições (Rate Limit)
const requestCount = new Map<string, number>();
const RATE_LIMIT_MAX_REQUESTS = 20;
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minuto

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

  // 🚨 Proteção: Bloqueio de spam de requisições (Rate Limit)
  if (!requestCount.has(clientIp)) {
    requestCount.set(clientIp, 1);
  } else {
    requestCount.set(clientIp, requestCount.get(clientIp)! + 1);
  }

  if (requestCount.get(clientIp)! > RATE_LIMIT_MAX_REQUESTS) {
    console.log(`[BAN] IP bloqueado por excesso de requisições: ${clientIp}`);
    bannedIpsWithTime.set(clientIp, Date.now());
    return NextResponse.json(
      { error: "Muitas requisições. Tente mais tarde." },
      { status: 429 }
    );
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

  // Permitir arquivos do Next.js, mas bloquear acessos diretos via URL
  if (
    requestedRoute.startsWith("/_next/static") ||
    requestedRoute.startsWith("/_next/image")
  ) {
    return NextResponse.next(); // Permite carregar arquivos necessários
  }

  // 🔹 Se nada for acionado, permite a requisição continuar
  return NextResponse.next();
}

// 🔹 Aplica o middleware para TODAS as páginas e APIs
export const config = {
  matcher: "/:path*",
};
