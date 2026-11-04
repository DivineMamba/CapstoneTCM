import bcrypt from 'bcryptjs';
import config from '../config.js';
import * as User from '../models/userModel.js';
import HttpError from '../utils/httpError.js';
import { validateRegistration, validateUpdate } from '../utils/validators.js';


const normalizeEmail = (email) => (typeof email === 'string' ? email.trim().toLowerCase() : email);

function assertNoConflict({ username, email }, excludeId) {
  const clash = User.existsByUsernameOrEmail({ username, email }, excludeId);
  if (!clash) return;
  const field = username !== undefined && clash.username === username ? 'username' : 'email';
  throw new HttpError(409, `That ${field} is already in use`);
}

// POST /api/users/register
export async function register(req, res) {
  console.log('userController.register() called');
  const body = req.body ?? {};
  const input = {
    username: typeof body.username === 'string' ? body.username.trim() : body.username,
    email: normalizeEmail(body.email),
    password: body.password,
    fullName: typeof body.fullName === 'string' ? body.fullName.trim() : body.fullName,
  };
  const errors = validateRegistration(input);
  if (errors.length) throw new HttpError(400, 'Validation failed', errors);
  assertNoConflict(input, 0);
  const passwordHash = await bcrypt.hash(input.password, config.bcryptRounds);
  const user = User.create({ ...input, passwordHash });

  //res.status(201).json({ user, token: signToken(user) });
  res.status(201).json({ user, token: 'Implement JWT later'});
}

// POST /api/users/login   body: { login: <email or username>, password }
export async function login(req, res) {
  const { login, email, username, password } = req.body ?? {};
  const identifier = (login ?? email ?? username);
  if (typeof identifier !== 'string' || typeof password !== 'string') {
    throw new HttpError(400, 'login (email or username) and password are required');
  }
  
  const id = identifier.trim();
  
  const row = User.findAuthByLogin(id.includes('@') ? id.toLowerCase() : id);
  // Same message for unknown user and wrong password, so accounts can't be probed.
  if (!row || !(await bcrypt.compare(password, row.password_hash))) {
    throw new HttpError(401, 'Invalid credentials');
  }

  const user = User.findById(row.id);
  //res.json({ user, token: signToken(user) });
  res.status(201).json({ user, token: 'Implement JWT later'});
}