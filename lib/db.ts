import { PrismaClient } from "@/prisma/generated/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

declare global {
  var db: PrismaClient | undefined;
}

function createClient() {
  const url = new URL(process.env.DATABASE_URL!);

  const adapter = new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port) || 4000,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.slice(1),
    ssl: { rejectUnauthorized: true }, // TiDB Cloud requires TLS
    connectionLimit: 5,
    connectTimeout: 15000,
  });

  return new PrismaClient({ adapter });
}

export const db = globalThis.db ?? createClient();

if (process.env.NODE_ENV !== "production") globalThis.db = db;