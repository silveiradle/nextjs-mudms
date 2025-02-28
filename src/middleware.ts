import { NextRequest, NextResponse } from "next/server";
import getRealTime from "./utils/getDate";
import { restrictAccess } from "./middlewares/restrictAccess";

// 🔹 Lista de IPs banidos temporariamente
const bannedIpsWithTime = new Map<string, number>();
// const BAN_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 dias

export function middleware(req: NextRequest) {
  const clientIp = req.headers.get("x-forwarded-for") || "IP desconhecido"; 

  // Log
  const realTime = getRealTime();
  const log = `[${realTime}] IP ${clientIp} - [${req.method}] ${req.nextUrl.pathname}`;
  console.log(log);
  
  // Restrict access
  restrictAccess(req);

  // 🚨 Proteção: Bloqueio contra tentativas de mineração de criptomoedas
  const miningHeaders = ["mining.subscribe", "eth_submitLogin"];
  for (const header of miningHeaders) {
    if (req.headers.get(header)) {
      console.log(`[BAN] Mineração detectada: ${clientIp}`);
      bannedIpsWithTime.set(clientIp, Date.now());
      return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
