import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  console.log("Home GET: ", req);

  return NextResponse.json({
    message: "Rota privada",
    status: 200,
  });
}
