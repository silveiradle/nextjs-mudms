import { getDbConnection } from "@/lib/database";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const pool = await getDbConnection();

    if (!pool) throw new Error("Falha ao conectar ao banco de dados");

    const result = await pool.request().query("SELECT * FROM GameServerInfo");

    const response = result.recordset[0];

    console.log(response);

    return NextResponse.json(
      {
        items: response.ItemCount,
        zen: response.ZenCount,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(`[Teste] Erro interno ao buscar dados`);

    return NextResponse.json(
      { error: "Ocorreu um erro inesperado. Tente novamente mais tarde." },
      { status: 500 }
    );
  }
}
