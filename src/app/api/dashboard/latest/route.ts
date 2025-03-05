import { getDbConnection } from "@/lib/database";
import { NextResponse } from "next/server";

interface Acccount {
  memb_guid: string;
  memb___id: string;
}

export async function GET() {
  try {
    const pool = await getDbConnection();
    if (!pool) {
      console.error("Não foi possível conectar ao banco de dados.");
      return NextResponse.json({
        message: "Não foi possível realizar a consulta.",
        status: 500,
      });
    }

    const query = `SELECT memb_guid, memb___id FROM MEMB_INFO ORDER BY memb_guid DESC`;

    const result = await pool.request().query(query);

    const response = result?.recordset.map((acc: Acccount) => ({
      account: acc.memb___id,
      id: acc.memb_guid,
    }));
 
    return NextResponse.json({
      status: 200,
      data: response,
    });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return NextResponse.json({
      status: 403,
      message: "Houve um erro.",
    });
  }
}
