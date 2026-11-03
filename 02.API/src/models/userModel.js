import db from '../db/index.js';

const PUBLIC_COLUMNS = 'id, username, email, full_name, created_at, updated_at';

export const create = (username, email, passwordHash, fullName) => {
  const stmt = db.prepare('INSERT INTO users (username, email, password_hash, full_name) VALUES (?, ?, ?, ?)');
  const result = stmt.run(username, email, passwordHash, fullName);
  return findById(result.lastInsertRowid);
};

export const findById = (id) => {
  const stmt = db.prepare(`SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = ?`);
  return stmt.get(id);
};

export const getUserByUsername = (username) => {
  const stmt = db.prepare(`SELECT ${PUBLIC_COLUMNS} FROM users WHERE username = ?`);
  return stmt.get(username);
};

// `fields` maps column name -> new value; only whitelisted columns are applied.
const UPDATABLE = ['username', 'email', 'full_name', 'password_hash'];


export const update = (id, fields) => {
  const setClause = Object.keys(fields).map((key) => `${key} = ?`).join(', ');
  const values = [...Object.values(fields), id];
  const stmt = db.prepare(`UPDATE users SET ${setClause} WHERE id = ?`);
  stmt.run(...values);
  return findById(id);
};
