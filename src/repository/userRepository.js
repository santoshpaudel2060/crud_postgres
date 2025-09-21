import pool from "../config/db.js";

const createTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(100)
      );
    `);
    console.log("Table created or already exists");
  } catch (err) {
    console.error(err);
  }
};

createTable();

export const CREATE_USER = `
INSERT INTO users (name, email) VALUES ($1, $2)
RETURNING *;
`;

export const GET_ALL_USERS = `
SELECT * FROM users 
ORDER BY id ASC;
`;

export const GET_USER_BY_ID = `
SELECT * FROM users
WHERE id = $1;
`;

export const UPDATE_USER = `
UPDATE users 
SET name = $1, email =$2, password =$3
WHERE id = $4
RETURNING *;
`;

export const DELETE_USER = `
DELETE FROM users 
WHERE id = $1;
`;
