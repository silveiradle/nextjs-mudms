import { getDbConnection } from "@/lib/database";
import limiter from "@/middlewares/rateLimiter";
import { restrictAccess } from "@/middlewares/restrictAccess";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const accessError = restrictAccess(req);
    if (accessError) {
      console.error("[API] Acesso restrito:", accessError);
      return accessError;
    }

    const limitError = await limiter(req);
    if (limitError) {
      console.error("[API] Rate Limit atingido:", limitError);
      return limitError;
    }

    const pool = await getDbConnection();
    if (!pool) throw new Error("Falha ao conectar ao banco de dados");

    const result = await pool
      .request()
      .query(
        "SELECT TOP 3 Name, Class, ResetCount FROM Character ORDER BY ResetCount DESC"
      );

    const ranking = result.recordset?.map((player) => ({
      name: player.Name,
      class: player.Class,
      count: player.ResetCount,
    })) || [];

    console.log("[API] Ranking retornado:", ranking);

    return NextResponse.json({ ranking }, { status: 200 });

  } catch (error: any) {
    console.error(`[API] Erro ao buscar ranking de resets: ${error.message}`);

    return NextResponse.json(
      { ranking: [], error: "Erro ao buscar ranking" },
      { status: 500 }
    );
  }
}
