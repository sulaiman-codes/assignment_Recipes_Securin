import dotenv from 'dotenv';
import pkg from 'pg';
const { Pool } = pkg;


dotenv.config();


export const pool = new Pool({
host: process.env.PGHOST,
port: Number(process.env.PGPORT || 5432),
database: process.env.PGDATABASE,
user: process.env.PGUSER,
password: process.env.PGPASSWORD,
});


export async function initDb() {
await pool.query((await import('node:fs/promises')).readFile
? await (await import('node:fs/promises')).readFile(new URL('../schema.sql', import.meta.url)).then(b=>b.toString())
: ''
).catch(()=>{});
}