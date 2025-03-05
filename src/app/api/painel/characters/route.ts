import { getDbConnection, sql } from "@/lib/database";
import { verifyToken } from "@/utils/jwt";
import { NextRequest, NextResponse } from "next/server"; 

interface Character {
  AccountID: string;
  Name: string;
  cLevel: number;
  Class: number;
  Experience: number;
  Strength: number;
  CtlCode: number;
  MasterResetCount: number;
  Dexterity: number;
  Vitality: number;
  Energy: number;
  Leadership?: number;
  Money: number;
  Life: number;
  MaxLife: number;
  Mana: number;
  MaxMana: number;
  BP: number;
  MaxBP: number;
  Shield: number;
  MaxShield: number;
  ResetCount: number;
  PkLevel: number;
  HeroTotal: number;
  duel_total: number;
  MapNumber: number;
  MapPosX: number;
  MapPosY: number;
}

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get("token")?.value;

    if (!token)
      return NextResponse.json({
        message: "Não autorizado",
        status: 401,
      });

    const decoded = await verifyToken(token);

    if (!decoded || !decoded.memb___id) {
      return NextResponse.json({ message: "Token inválido" }, { status: 401 });
    }

    const pool = await getDbConnection();
    if (!pool) {
      console.error("Não foi possível conectar ao banco de dados.");
      return NextResponse.json({
        message: "Não foi possível realizar a consulta.",
        status: 500,
      });
    }

    // Pegar dados dos personagens
    const result = await pool
      .request()
      .input("memb___id", sql.VarChar(10), decoded.memb___id)
      .query(
        "SELECT * FROM Character WHERE AccountID = @memb___id ORDER BY ResetCount DESC"
      );

    const response = result?.recordset.map((char: Character) => ({
      accountID: char.AccountID,
      name: char.Name,
      level: char.cLevel,
      class: char.Class,
      experience: char.Experience,
      strength: char.Strength,
      ctlCode: char.CtlCode,
      masterResetCount: char.MasterResetCount,
      dexterity: char.Dexterity,
      vitality: char.Vitality,
      energy: char.Energy,
      leadership: char.Leadership ?? 0,
      money: char.Money,
      life: char.Life,
      maxLife: char.MaxLife,
      mana: char.Mana,
      maxMana: char.MaxMana,
      bp: char.BP,
      maxBp: char.MaxBP,
      shield: char.Shield,
      maxShield: char.MaxShield,
      resets: char.ResetCount,
      pkLevel: char.PkLevel,
      heroTotal: char.HeroTotal,
      duelTotal: char.duel_total,
      mapNumber: char.MapNumber,
      mapPosX: char.MapPosX,
      mapPosY: char.MapPosY,
    }));

    return NextResponse.json({
      data: response,
      status: 200,
    });
  } catch (error) {
    console.log("Account Characters: ", error);
    return NextResponse.json({
      status: 403,
      message: "Houve um erro.",
    });
  }
}
