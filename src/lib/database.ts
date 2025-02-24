import sql from "mssql";
import dotenv from "dotenv-safe";

dotenv.config();

const config: sql.config = {
  user: process.env.SQL_USER!,
  password: process.env.SQL_PASSWORD!,
  database: process.env.SQL_DATABASE!,
  server: process.env.SQL_SERVER!,
  port: Number(process.env.SQL_PORT),
  pool: {
    max: 10,
    min: 2,
    idleTimeoutMillis: 30000,
  },
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

let poolPromise: Promise<sql.ConnectionPool>;

export async function getDbConnection(): Promise<sql.ConnectionPool> {
  console.log("[DB] Tentando conectar com o banco de dados...");
  if (!poolPromise) {
    poolPromise = sql
      .connect(config)
      .then((pool) => {
        console.log("[DB] Conectado! Tentando realizar query.");
        return pool;
      })
      .catch((error) => {
        console.error(
          "[DB] Não foi possível conectar com o banco de dados. ",
          error
        );
        throw new Error("Erro 390"); // Falha na conexao com o DB
      });
  }
  return poolPromise;
}

export { sql };
