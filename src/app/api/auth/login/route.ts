import { getDbConnection } from "@/lib/database";
import { NextRequest, NextResponse } from "next/server";
import { UserAccount } from "../../../../types/UserAccount";
import { generateToken } from "@/utils/jwt";
import sql from "mssql";
import { LRUCache } from "lru-cache";

const loginAttempts = new LRUCache({ max: 200, ttl: 15 * 60 * 1000 });

export async function POST(req: NextRequest) {
  const key =
    req.headers.get("x-forwarded-for")?.split(",")[0] ||
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-real-ip") ||
    "global";

  if (loginAttempts.has(key)) {
    return NextResponse.json(
      { message: "Muitas tentativas. Aguarde 15 minutos." },
      { status: 429 }
    );
  }

  loginAttempts.set(key, true);

  try {
    const { login, password } = await req.json();

    if (!login || !password)
      return NextResponse.json(
        { message: "Login e senha são obrigatórios!" },
        { status: 400 }
      );

    const pool = await getDbConnection();
    const result = await pool
      .request()
      .input("login", sql.VarChar(10), login)
      .query("SELECT * FROM MEMB_INFO WHERE memb___id = @login");

    if (result.recordset.length === 0)
      return NextResponse.json(
        { message: "Conta não encontrada" },
        { status: 404 }
      );

    const userAccount: UserAccount = result.recordset[0];

    if (userAccount.memb__pwd !== password)
      return NextResponse.json({ message: "Senha inválida" }, { status: 401 });

    const token = await generateToken({
      memb___id: userAccount.memb___id,
      role: "user",
    });

    const response = NextResponse.json(
      {
        message: "Login bem-sucedido",
        user: {
          account: userAccount.memb___id,
          email: userAccount.mail_addr,
        },
      },
      { status: 200 }
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60,
    });

    return response;
  } catch (error) {
    console.error("Erro no login:", error);
    return NextResponse.json(
      { message: "Erro. Contate um administrador!" },
      { status: 500 }
    );
  }
}
