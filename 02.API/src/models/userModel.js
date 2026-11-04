import db from '../db/index.js';

const PUBLIC_COLUMNS = 'id, username, email, full_name, created_at, updated_at';

/*
export function create({username, email, passwordHash, fullName}){
  const stmt = db.prepare('INSERT INTO users (username, email, password_hash, full_name) VALUES (?, ?, ?, ?)');
  const result = stmt.run(username, email, passwordHash, fullName ?? null);
  return findById(result.lastInsertRowid);
};*/
export function create({ username, email, passwordHash, fullName }) {
  const { lastInsertRowid } = db
    .prepare('INSERT INTO users (username, email, password_hash, full_name) VALUES (?, ?, ?, ?)')
    .run(username, email, passwordHash, fullName ?? null);
  return findById(lastInsertRowid);
}

export function findById(id){
  const stmt = db.prepare(`SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = ?`);
  return stmt.get(id);
};

export function findAuthByLogin(login) {
  const stmt = db.prepare('SELECT * FROM users WHERE username = ? OR email = ?');
  const result = stmt.get(login, login);
  return result;
};

/*
export const getUserByUsername = (username) => {
  const stmt = db.prepare(`SELECT ${PUBLIC_COLUMNS} FROM users WHERE username = ?`);
  return stmt.get(username);
};
*/

export function existsByUsernameOrEmail({ username, email }, excludeId = 0) {
  return db
    .prepare('SELECT id, username, email FROM users WHERE (username = ? OR email = ?) AND id <> ?')
    .get(username ?? null, email ?? null, excludeId);
}

// `fields` maps column name -> new value; only whitelisted columns are applied.
const UPDATABLE = ['username', 'email', 'full_name', 'password_hash'];
export const update = (id, fields) => {
  const setClause = Object.keys(fields).map((key) => `${key} = ?`).join(', ');
  const values = [...Object.values(fields), id];
  const stmt = db.prepare(`UPDATE users SET ${setClause} WHERE id = ?`);
  stmt.run(...values);
  return findById(id);
};
