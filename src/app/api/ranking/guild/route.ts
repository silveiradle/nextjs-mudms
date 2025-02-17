import { getDbConnection } from "@/lib/database";
import limiter from "@/middlewares/rateLimiter";
import { restrictAccess } from "@/middlewares/restrictAccess";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
   const accessError = restrictAccess(req);
    if (accessError) return accessError;
  
    const limitError = limiter(req);
    if (limitError) return limitError;

  try {
    const pool = await getDbConnection();

    const result = await pool
      .request()
      .query(
        "SELECT TOP 3 G_Name, G_Master, G_Score, G_Mark FROM Guild ORDER BY G_Score DESC"
      );

    if (!result.recordset || result.recordset.length === 0) {
      return NextResponse.json({ error: "Sem Guilds no Ranking." }, { status: 404 });
    }

    const guilds = result.recordset.map((guild: any) => ({
      name: guild.G_Name,
      leader: guild.G_Master,
      score: guild.G_Score,
      symbol: guild.G_Mark ? Buffer.from(guild.G_Mark).toString("hex") : null, // Convertendo binário para hex
    }));

    return NextResponse.json({ guilds }, { status: 200 });
  } catch (error: any) {
    console.error(`[API] Erro ao buscar ranking de guilds: ${error.message}`);
    return NextResponse.json(
      { error: "Ocorreu um erro ao buscar o ranking. Tente novamente mais tarde." },
      { status: 500 }
    );
  }
}
