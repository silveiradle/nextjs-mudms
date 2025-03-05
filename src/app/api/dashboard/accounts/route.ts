import { getDbConnection } from "@/lib/database";
import { formatDateTime } from "@/utils/logToDate";
import { NextResponse } from "next/server";

interface Acccount {
  memb___id: string;
  IP: string;
  ConnectTM: string;
  DisConnectTM: string;
  OnlineHours: string;
  ConnectStat: boolean;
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

    const query = `SELECT * FROM MEMB_STAT ORDER BY DisConnectTM DESC`;

    const result = await pool.request().query(query);

    const response = result?.recordset.map((acc: Acccount) => ({
      account: acc.memb___id,
      ip: acc.IP,
      lastLogin: formatDateTime(acc.ConnectTM),
      lastLogout: formatDateTime(acc.DisConnectTM),
      onlineHours: acc.OnlineHours,
      online: acc.ConnectStat,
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
