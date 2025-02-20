import { NextRequest, NextResponse } from "next/server";

export function restrictAccess(req: NextRequest): NextResponse | null {
  const origin = req.headers.get("referer") || req.headers.get("origin");
  const clientIp = req.headers.get("x-forwarded-for") || "IP desconhecido";

  if (!origin || !origin.includes(process.env.NEXT_PUBLIC_BASE_URL as string)) {
    console.log(
      `[RestrictAccess] Acesso negado para: ${origin}, IP: ${clientIp}`
    );
    return NextResponse.json(
      { error: "Acesso não permitido." },
      { status: 403 }
    );
  }

  return null;
}
