import { NextRequest, NextResponse } from "next/server";
import { dangerFlags } from "./utils/dangerFlags";

const bannedIpsWithTime = new Map<string, number>();
const BAN_DURATION = 7 * 24 * 60 * 60 * 1000;

export function middleware(req: NextRequest) {
  const clientIp = req.headers.get("x-forwarded-for") || "IP desconhecido";
  const requestedRoute = req.nextUrl.pathname;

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
      bannedIpsWithTime.delete(clientIp);
    }
  }

  if (req.nextUrl.pathname.startsWith("/_next/static")) {
    return new Response("Acesso negado.", { status: 403 });
  }

  if (dangerFlags.includes(requestedRoute)) {
    console.log(`[BAN] IP banido por acessar ${requestedRoute}: ${clientIp}`);
    bannedIpsWithTime.set(clientIp, Date.now());

    return NextResponse.json(
      { error: "Você foi banido por comportamento suspeito." },
      { status: 403 }
    );
  }
}

export const config = {
  matcher: "/:path*",
};
