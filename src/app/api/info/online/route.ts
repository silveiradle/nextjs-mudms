import { restrictAccess } from "@/middlewares/restrictAccess";
import limiter from "@/middlewares/rateLimiter";
import { NextRequest, NextResponse } from "next/server";
import { getDbConnection } from "@/lib/database";

export async function GET(req: NextRequest) {
  const accessError = restrictAccess(req);
  if (accessError) return accessError;

  // const limitError = await limiter(req);
  // if (limitError) return limitError;

  try {
    const pool = await getDbConnection();

    const result = await pool
      .request()
      .query(
        "SELECT COUNT(*) AS onlineCount FROM MEMB_STAT WHERE ConnectStat = '1'"
      );

    const onlineCount = result.recordset?.[0]?.onlineCount || 0;

    return NextResponse.json({ online: onlineCount }, { status: 200 });
  } catch (error: any) {
    console.error(
      `[API] Erro interno ao buscar jogadores online: ${error.message}`
    );

    return NextResponse.json(
      { error: "Ocorreu um erro inesperado. Tente novamente mais tarde." },
      { status: 500 }
    );
  }
}
