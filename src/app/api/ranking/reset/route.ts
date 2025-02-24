import { getDbConnection } from "@/lib/database";
import { restrictAccess } from "@/middlewares/restrictAccess";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const accessError = restrictAccess(req);
    if (accessError) {
      console.error("[API] Acesso restrito:", accessError);
      return NextResponse.json(
        { ranking: [], error: "Acesso negado" },
        { status: 403 }
      );
    }

    const pool = await getDbConnection();
    if (!pool) {
      console.error("Não foi possível conectar ao banco de dados.");
      return NextResponse.json(
        { ranking: null, error: "[Erro 1] Contate um administrador" },
        { status: 500 }
      );
    }

    const query = `
      SELECT TOP 3 Name, Class, ResetCount 
      FROM Character 
      ORDER BY ResetCount DESC
    `;

    const result = await pool.request().query(query);

    const ranking =
      result?.recordset?.map((player) => ({
        name: player.Name,
        class: player.Class,
        count: player.ResetCount,
      })) || [];

    return NextResponse.json({ ranking }, { status: 200 });
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return NextResponse.json(
      {  error: "[Erro 1] Contate um administrador." },
      { status: 500 }
    );
  }
}
