import { RateLimiterMemory } from "rate-limiter-flexible";
import { NextRequest, NextResponse } from "next/server";

// 🔹 5 requisições por IP a cada 15 minutos
const rateLimiter = new RateLimiterMemory({
  points: 5, 
  duration: 15 * 60,
});

// 🔹 Função para pegar o IP real do cliente
const getClientIp = (req: NextRequest): string => {
  const forwardedFor = req.headers.get("x-forwarded-for");
  const realIp = req.headers.get("cf-connecting-ip");

  // Pega o primeiro IP válido da lista de proxies (se houver múltiplos)
  return (forwardedFor?.split(",")[0] || realIp || "127.0.0.1").trim();
};

export default async function limiter(req: NextRequest): Promise<NextResponse> {
  try {
    const ip = getClientIp(req);
    
    console.log(`[RateLimiter] Tentativa de acesso com IP: ${ip}`);
 
    await rateLimiter.consume(ip);

    return new NextResponse(null, { status: 200 });
  } catch (error) {
    console.error("[RateLimiter] Limite excedido:", error);

    return NextResponse.json(
      { error: "Muitas tentativas. Tente novamente mais tarde." },
      { status: 429 }
    );
  }
}
