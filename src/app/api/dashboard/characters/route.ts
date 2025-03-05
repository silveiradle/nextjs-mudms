import { getDbConnection } from "@/lib/database";
import getClassName from "@/utils/getClassName";
import { NextResponse } from "next/server";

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

    const query = ` SELECT * FROM Character ORDER BY ResetCount DESC`;
    const result = await pool.request().query(query);

    const response = result?.recordset.map((char: Character) => ({
      accountID: char.AccountID,
      name: char.Name,
      level: char.cLevel,
      class: getClassName(char.Class),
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
      status: 200,
      data: response,
    });
  } catch (error) {
    console.log("Characters: ", error);
    return NextResponse.json({
      status: 403,
      message: "Houve um erro.",
    });
  }
}
