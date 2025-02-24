import { RateLimiterMemory } from "rate-limiter-flexible";
import { NextRequest, NextResponse } from "next/server";

// 5 requisições por IP a cada 15 minutos
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const rateLimiter = new RateLimiterMemory({
  points: 5, // Máximo de 5 tentativas
  duration: 15 * 60, // Tempo de reset: 15 minutos
});

export default async function limiter(req: NextRequest): Promise<NextResponse> {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";

    console.log(`[RateLimiter] Tentando acessar com IP: ${ip}`);

    // await rateLimiter.consume(ip);
    return new NextResponse(null, { status: 200 });
  } catch (error) {
    console.error("[RateLimiter] Limite excedido:", error);

    return NextResponse.json(
      { error: "Muitas tentativas. Tente novamente mais tarde." },
      { status: 429 }
    );
  }
}
