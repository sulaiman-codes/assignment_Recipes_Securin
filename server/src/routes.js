import express from 'express';
import { pool } from './db.js';
import { parseComparator } from './util.js';


const router = express.Router();


// GET /api/recipes?page=&limit=
router.get('/recipes', async (req, res) => {
const page = Math.max(1, parseInt(req.query.page || '1', 10));
const limit = Math.min(100, Math.max(1, parseInt(req.query.limit || '10', 10)));
const offset = (page - 1) * limit;


const { rows } = await pool.query(
`SELECT id, cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves
FROM recipes
ORDER BY rating DESC NULLS LAST, id ASC
LIMIT $1 OFFSET $2`,
[limit, offset]
);
const total = (await pool.query('SELECT count(*) FROM recipes')).rows[0].count;
res.json({ page, limit, total: Number(total), data: rows });
});


// GET /api/recipes/search
// Query: calories (<=400), title (partial), cuisine (exact), total_time (<=120), rating (>=4.5)
router.get('/recipes/search', async (req, res) => {
const { calories, title, cuisine, total_time, rating } = req.query;


const where = [];
const vals = [];


// title partial – use ILIKE for simplicity
if (title) {
vals.push(`%${title}%`);
where.push(`title ILIKE $${vals.length}`);
}

// cuisine exact
if (cuisine) {
vals.push(cuisine);
where.push(`cuisine = $${vals.length}`);
}


// total_time comparator
const timeCmp = parseComparator(total_time);
if (timeCmp) {
vals.push(timeCmp.value);
where.push(`total_time ${timeCmp.op} $${vals.length}`);
}

// rating comparator
const ratingCmp = parseComparator(rating);
if (ratingCmp) {
vals.push(ratingCmp.value);
where.push(`rating ${ratingCmp.op} $${vals.length}`);
}


// calories comparator – extract numeric from nutrients->>'calories'
const calCmp = parseComparator(calories);
if (calCmp) {
vals.push(calCmp.value);
where.push(`NULLIF(regexp_replace(nutrients->>'calories', '[^0-9]', '', 'g'), '')::int ${calCmp.op} $${vals.length}`);
}


const sql = `SELECT id, cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves
FROM recipes
${where.length ? 'WHERE ' + where.join(' AND ') : ''}
ORDER BY rating DESC NULLS LAST, id ASC
LIMIT 100`;


const { rows } = await pool.query(sql, vals);
res.json({ data: rows });
});


export default router;