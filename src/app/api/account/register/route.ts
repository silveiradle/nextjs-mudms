import { restrictAccess } from "@/middlewares/restrictAccess";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getDbConnection, sql } from "@/lib/database";
import limiter from "@/middlewares/rateLimiter";

const registerSchema = z.object({
  login: z
    .string()
    .min(4, "O login deve ter pelo menos 4 caracteres.")
    .max(10, "O login deve ter no máximo 10 caracteres.")
    .regex(/^[a-zA-Z0-9]+$/, "O login só pode conter letras e números."),
  password: z
    .string()
    .min(6, "A senha deve ter pelo menos 6 caracteres.")
    .max(10, "A senha deve ter no máximo 10 caracteres."),
  email: z.string().email("Email inválido."),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  const accessError = restrictAccess(req);
  if (accessError) return accessError;

  const rateLimitResponse = await limiter(req);
  if (rateLimitResponse) return rateLimitResponse;

  try {
    const body = await req.json();
    const parsedData = registerSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        { error: parsedData.error.format() },
        { status: 400 }
      );
    }

    const { login, password, email } = parsedData.data;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "E-mail inválido." }, { status: 400 });
    }

    const pool = await getDbConnection();

    // 🔹 Verifica se usuário já existe
    const result = await pool
      .request()
      .input("login", sql.VarChar(10), login)
      .input("email", sql.VarChar(255), email)
      .query(
        "SELECT memb___id FROM MEMB_INFO WHERE memb___id = @login OR mail_addr = @email"
      );

    if (result.recordset.length > 0) {
      return NextResponse.json(
        { error: "Usuário já existe." },
        { status: 400 }
      );
    }

    const defaultConf = {
      memb_name: "TMT",
      sno__numb: 1234,
      mail_chek: 0,
      bloc_code: 0,
      ctl1_code: 1,
      AccountLevel: 0,
      AccountExpireDate: "1900-01-01 00:00:00",
    };

    await pool
      .request()
      .input("login", sql.VarChar(10), login)
      .input("password", sql.VarChar(255), password)
      .input("email", sql.VarChar(255), email)
      .input("memb_name", sql.VarChar(50), defaultConf.memb_name)
      .input("sno_numb", sql.Int, defaultConf.sno__numb)
      .input("mail_chek", sql.Int, defaultConf.mail_chek)
      .input("bloc_code", sql.Int, defaultConf.bloc_code)
      .input("ctl1_code", sql.Int, defaultConf.ctl1_code)
      .input("AccountLevel", sql.Int, defaultConf.AccountLevel)
      .input("AccountExpireDate", sql.DateTime, defaultConf.AccountExpireDate)
      .query(`
        INSERT INTO MEMB_INFO (memb___id, memb__pwd, mail_addr, memb_name, sno__numb, mail_chek, bloc_code, ctl1_code, AccountLevel, AccountExpireDate)
        VALUES (@login, @password, @email, @memb_name, @sno_numb, @mail_chek, @bloc_code, @ctl1_code, @AccountLevel, @AccountExpireDate)
      `);

    return NextResponse.json(
      { success: "Usuário registrado com sucesso!" },
      { status: 201 }
    );
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (err) {
    return NextResponse.json(
      { error: "Não foi possível registrar sua conta." },
      { status: 500 }
    );
  }
}
