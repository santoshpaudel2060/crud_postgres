import pool from "../config/db.js";
import bcrypt from "bcryptjs";
import {
  CREATE_USER,
  DELETE_USER,
  GET_USER_BY_ID,
  GET_ALL_USERS,
  UPDATE_USER,
} from "../repository/userRepository.js";

export const createUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(CREATE_USER, [name, email, hashedPassword]);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: err.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const result = await pool.query(GET_ALL_USERS);
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUserById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(GET_USER_BY_ID, [id]);
    if (result.rows.length === 0)
      res.status(404).json({ message: "User not found" });
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateUser = async (req, res) => {
  const { id } = req.params;
  const { email, name, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(UPDATE_USER, [
      name,
      email,
      hashedPassword,
      id,
    ]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query(DELETE_USER, [id]);
    res.status(200).json({ message: "User Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
