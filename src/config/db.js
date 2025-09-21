import pg from "pg";

import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  port: 5432,
  password: "$@ntosh@123",
  database: "demopost",
});
pool.connect().then(() => console.log("connected"));

export default pool;
