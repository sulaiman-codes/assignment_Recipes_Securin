import fs from 'node:fs/promises';
import path from 'node:path';
import dotenv from 'dotenv';
import { pool } from './db.js';
import { nullableNumber } from './util.js';


dotenv.config();


async function ensureSchema() {
const schemaPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', 'schema.sql');
const sql = await fs.readFile(schemaPath, 'utf8');
await pool.query(sql);
}

function sanitizeRecipe(r) {
const recipe = { ...r };
// Normalize numeric fields; treat NaN as null
recipe.rating = nullableNumber(recipe.rating);
recipe.prep_time = nullableNumber(recipe.prep_time);
recipe.cook_time = nullableNumber(recipe.cook_time);
recipe.total_time = nullableNumber(recipe.total_time);
return recipe;
}


async function seed() {
await ensureSchema();
const jsonPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', 'US_recipes.json');
const raw = await fs.readFile(jsonPath, 'utf8');
const data = JSON.parse(raw);


const recipes = Object.values(data).map(sanitizeRecipe);


// Clear table (optional); comment if you want incremental loads
await pool.query('TRUNCATE TABLE recipes RESTART IDENTITY');


const text = `INSERT INTO recipes
(cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves)
VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9)`;


for (const r of recipes) {
const values = [
r.cuisine || null,
r.title || null,
r.rating,
r.prep_time,
r.cook_time,
r.total_time,
r.description || null,
JSON.stringify(r.nutrients || {}),
r.serves || null,
];
await pool.query(text, values);
}
console.log(`Seeded ${recipes.length} recipes.`);
}


seed().then(() => process.exit(0)).catch(err => { console.error(err); process.exit(1); });