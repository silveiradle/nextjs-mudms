import { NextRequest, NextResponse } from "next/server";

export function restrictAccess(req: NextRequest): NextResponse | null {
  const origin = req.headers.get("referer") || req.headers.get("origin");
  const clientIp = req.headers.get("x-forwarded-for") || "IP desconhecido";

  const allowedOrigins = [
    "http://141.11.128.65:3000",
    "https://mudimension.com",
    "http://localhost:3000",
  ];

  const normalizedOrigin = origin ? origin.replace(/\/$/, "") : null;

  if (!normalizedOrigin || !allowedOrigins.includes(normalizedOrigin)) {
    console.log(
      `[RestrictAccess] Acesso negado para: ${normalizedOrigin}, IP: ${clientIp}`
    );
    return NextResponse.json(
      { error: "Acesso não permitido." },
      { status: 403 }
    );
  }

  return null; // Acesso permitido
}
