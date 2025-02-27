import { NextRequest, NextResponse } from "next/server";
import { requestBlocker } from "./requestBlocker"

export function middleware(req: NextRequest) {
  const response = requestBlocker(req);
  if (response) return response;

  return NextResponse.next(); // Continua a requisição se não for bloqueada
}

// 🔹 Aplica o middleware em toda API
export const config = {
  matcher: "/api/:path*",
};
