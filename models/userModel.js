const bcrypt = require('bcryptjs');
const pool = require('../config/database');

const BCRYPT_ROUNDS = Number(process.env.BCRYPT_ROUNDS) || 12;

async function hashPassword(password) {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

async function findAll() {
  const [rows] = await pool.execute(
    'SELECT id, name, email, status, createdAt, updatedAt FROM users ORDER BY id DESC'
  );
  return rows;
}

async function findById(id) {
  const [rows] = await pool.execute(
    'SELECT id, name, email, status, createdAt, updatedAt FROM users WHERE id = ?',
    [id]
  );
  return rows[0] || null;
}

async function create({ name, email, password, status }) {
  const passwordHash = await hashPassword(password);
  const [result] = await pool.execute(
    'INSERT INTO users (name, email, password, status) VALUES (?, ?, ?, ?)',
    [name, email, passwordHash, status || 'active']
  );
  return findById(result.insertId);
}

async function update(id, { name, email, password, status }) {
  const assignments = [];
  const values = [];

  if (name !== undefined) {
    assignments.push('name = ?');
    values.push(name);
  }
  if (email !== undefined) {
    assignments.push('email = ?');
    values.push(email);
  }
  if (password) {
    assignments.push('password = ?');
    values.push(await hashPassword(password));
  }
  if (status !== undefined) {
    assignments.push('status = ?');
    values.push(status);
  }

  if (assignments.length > 0) {
    assignments.push('updatedAt = CURRENT_TIMESTAMP');
    values.push(id);
    await pool.execute(
      `UPDATE users SET ${assignments.join(', ')} WHERE id = ?`,
      values
    );
  }

  return findById(id);
}

async function remove(id) {
  const [result] = await pool.execute('DELETE FROM users WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = { findAll, findById, create, update, remove };
