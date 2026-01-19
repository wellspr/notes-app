import "dotenv/config";
//import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "../../generated/prisma/client";

const adapter = new PrismaLibSql({
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN!,
});

const prisma = new PrismaClient({
    adapter,
});

export { prisma };

/* const connectionString = process.env.DATABASE_URL || "file:./dev.db";

const adapter = new PrismaBetterSqlite3({
    url: connectionString,
});

const prisma = new PrismaClient({
    adapter,
});

export { prisma }; */