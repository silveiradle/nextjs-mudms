import { getDbConnection } from "@/lib/database";
import limiter from "@/middlewares/rateLimiter";
import { restrictAccess } from "@/middlewares/restrictAccess";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const accessError = restrictAccess(req);
  if (accessError) return accessError;

  const limitError = await limiter(req);
  if (limitError) return limitError;


  try {
    const pool = await getDbConnection();

    const result = await pool
      .request()
      .query(
        "SELECT TOP 3 Name, Class, MasterResetCount FROM Character ORDER BY MasterResetCount DESC"
      );

    const ranking = result.recordset || [];

    if (ranking.length === 0) {
      return NextResponse.json(
        { error: "Sem usuários no ranking." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        ranking: ranking.map((player) => ({
          name: player.Name,
          class: player.Class,
          count: player.MasterResetCount,
        })),
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error(`[API] Erro ao buscar ranking de Master Resets: ${error.message}`);
    return NextResponse.json(
      { error: "Ocorreu um erro inesperado. Tente novamente mais tarde." },
      { status: 500 }
    );
  }
}