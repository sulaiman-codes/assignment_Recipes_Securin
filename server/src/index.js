import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDb } from './db.js';
import router from './routes.js';


dotenv.config();


const app = express();
app.use(express.json({ limit: '2mb' }));
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*' }));


app.use('/api', router);


const port = Number(process.env.PORT || 4000);


initDb()
.then(() => app.listen(port, () => console.log(`API on http://localhost:${port}`)))
.catch((e) => {
console.error('Failed to init DB', e);
process.exit(1);
});