const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 8181;
const SECRET = process.env.JWT_SECRET || 'stayhealthy-dev-secret-key';

app.use(cors());
app.use(express.json());

// Simple file-backed user store for local testing and persistence across requests
const usersFile = path.join(__dirname, 'users.json');
function loadUsers() {
  if (!fs.existsSync(usersFile)) return [];
  try {
    return JSON.parse(fs.readFileSync(usersFile, 'utf8'));
  } catch {
    return [];
  }
}
function saveUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
  return `${salt}:${hash}`;
}
function verifyPassword(password, stored) {
  const [salt, original] = stored.split(':');
  const candidate = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
  return crypto.timingSafeEqual(Buffer.from(original, 'hex'), Buffer.from(candidate, 'hex'));
}
function signToken(payload) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(JSON.stringify({ ...payload, iat: Math.floor(Date.now() / 1000) })).toString('base64url');
  const sig = crypto.createHmac('sha256', SECRET).update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${sig}`;
}

app.post('/api/auth/register', (req, res) => {
  const { role = 'Patient', name, email, phone, password } = req.body || {};
  if (!name || !email || !phone || !password) {
    return res.status(400).json({ error: 'All fields (name, email, phone, password) are required.' });
  }
  const users = loadUsers();
  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(409).json({ error: 'A user with this email already exists.' });
  }
  const newUser = {
    id: crypto.randomUUID(),
    role,
    name,
    email: email.toLowerCase(),
    phone,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  saveUsers(users);
  const authtoken = signToken({ user: { id: newUser.id, email: newUser.email, role: newUser.role } });
  return res.status(200).json({
    authtoken,
    user: { id: newUser.id, role: newUser.role, name: newUser.name, email: newUser.email, phone: newUser.phone },
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  const users = loadUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }
  const authtoken = signToken({ user: { id: user.id, email: user.email, role: user.role } });
  return res.status(200).json({
    authtoken,
    name: user.name,
    phone: user.phone,
    role: user.role,
    email: user.email,
  });
});

app.get('/api/auth/user', (req, res) => {
  const email = (req.headers.email || '').toLowerCase();
  const users = loadUsers();
  const user = users.find((u) => u.email === email);
  if (!user) return res.status(404).json({ error: 'User not found.' });
  return res.status(200).json({
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
  });
});

app.put('/api/auth/user', (req, res) => {
  const email = (req.headers.email || req.body?.email || '').toLowerCase();
  const users = loadUsers();
  const idx = users.findIndex((u) => u.email === email);
  if (idx === -1) return res.status(404).json({ error: 'User not found.' });
  if (req.body.name) users[idx].name = req.body.name;
  if (req.body.phone) users[idx].phone = req.body.phone;
  saveUsers(users);
  return res.status(200).json({
    message: 'Profile updated successfully',
    name: users[idx].name,
    phone: users[idx].phone,
    email: users[idx].email,
    role: users[idx].role,
  });
});

// Serve production Vite build inside server/build when available
const distDir = path.join(__dirname, 'build');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`StayHealthy server running on http://localhost:${PORT}`);
});
