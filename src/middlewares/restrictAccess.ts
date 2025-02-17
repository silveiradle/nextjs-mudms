import { NextRequest, NextResponse } from "next/server";

export function restrictAccess(req: NextRequest) {
  const origin = req.headers.get("referer") || req.headers.get("origin");

  const clientIp = req.headers.get("x-forwarded-for") || "IP desconhecido";
  console.log(
    `[RestrictAccess] Acesso permitido para: ${origin}, IP: ${clientIp}`
  );

  if (!origin || !origin.includes(process.env.NEXT_PUBLIC_BASE_URL as string)) {
    return NextResponse.json(
      { error: "Acesso não permitido." },
      { status: 403 }
    );
  }

  return;
}
