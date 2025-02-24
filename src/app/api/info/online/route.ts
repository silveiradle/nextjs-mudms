import { restrictAccess } from "@/middlewares/restrictAccess";
import { NextRequest, NextResponse } from "next/server";
import { getDbConnection } from "@/lib/database";

export async function GET(req: NextRequest) {
  const accessError = restrictAccess(req);
  if (accessError) return accessError;

  try {
    const pool = await getDbConnection();

    const result = await pool
      .request()
      .query(
        "SELECT COUNT(*) AS onlineCount FROM MEMB_STAT WHERE ConnectStat = '1'"
      );

    const onlineCount = result.recordset?.[0]?.onlineCount || 0;

    return NextResponse.json({ online: onlineCount }, { status: 200 });
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    
    return NextResponse.json(
      { online: null, error: "[Erro 1] Contate um administrador." },
      { status: 500 }
    );
  }
}
