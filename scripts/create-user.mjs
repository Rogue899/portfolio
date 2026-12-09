#!/usr/bin/env node
// Create (or update with --update) a login for the portfolio's /api/auth/login.
//
// Usage:  MONGODB_URI='<the Vercel MONGODB_URI>' node scripts/create-user.mjs [--update]
//   (or put MONGODB_URI in .env.local / .env; the shell value wins)
//
// It asks for the email, an optional name and the password (hidden, typed twice), hashes the
// password with bcryptjs the way api/auth/login.js checks it (bcrypt.compare against users.password),
// and writes { email, name, password: <hash>, createdAt } into the users collection of the URI's
// default database (the same client.db() that lib/mongodb.js uses).
// It never prints the connection string or the password.

import readline from 'node:readline';
import { Writable } from 'node:stream';
import { existsSync } from 'node:fs';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { MongoClient } from 'mongodb';

for (const file of ['.env.local', '.env']) {
  if (existsSync(file)) dotenv.config({ path: file, override: false, quiet: true });
}

const ROUNDS = 10;
const MIN_LENGTH = 8; // api/auth/login.js refuses shorter passwords
const update = process.argv.includes('--update');
const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error('MONGODB_URI is not set (shell, .env.local or .env).');
  process.exit(1);
}

let muted = false;
const out = new Writable({
  write(chunk, encoding, done) {
    if (!muted) process.stdout.write(chunk, encoding);
    done();
  }
});
const rl = readline.createInterface({ input: process.stdin, output: out, terminal: process.stdin.isTTY === true });

// Non-TTY (piped) input: read the lines up front so each question gets the next line.
const pending = [];
let waiter = null;
rl.on('line', (line) => {
  if (waiter) { const w = waiter; waiter = null; w(line); } else pending.push(line);
});
let closed = false;
rl.on('close', () => { closed = true; if (waiter) { const w = waiter; waiter = null; w(null); } });

function ask(question, hidden = false) {
  process.stdout.write(question);
  muted = hidden;
  return new Promise((resolve) => {
    const done = (line) => {
      muted = false;
      if (hidden) process.stdout.write('\n');
      resolve(line === null ? null : line.trim());
    };
    if (pending.length) done(pending.shift());
    else if (closed) done(null);
    else waiter = done;
  });
}

async function main() {
  const email = (await ask('Email: ') || '').toLowerCase();
  if (!email || !email.includes('@')) throw new Error('A valid email is required.');
  const name = await ask('Name (optional): ');
  const password = await ask(`Password (at least ${MIN_LENGTH} characters, hidden): `, true);
  if (!password || password.length < MIN_LENGTH) throw new Error(`The password needs at least ${MIN_LENGTH} characters.`);
  const again = await ask('Password again: ', true);
  if (again !== password) throw new Error('The two passwords differ.');
  rl.close();

  const hash = await bcrypt.hash(password, ROUNDS);
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });
  try {
    await client.connect();
    const users = client.db().collection('users');
    await users.createIndex({ email: 1 }, { unique: true });
    const existing = await users.findOne({ email }, { projection: { _id: 1 } });
    if (existing && !update) throw new Error('This email already has a login; run again with --update to change its password.');
    if (existing) {
      await users.updateOne({ email }, { $set: { password: hash, ...(name ? { name } : {}), updatedAt: new Date() } });
      console.log(`Updated the login for ${email}.`);
    } else {
      await users.insertOne({ email, ...(name ? { name } : {}), password: hash, createdAt: new Date() });
      console.log(`Created a login for ${email}.`);
    }
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  rl.close();
  // Never echo the connection string, even inside a driver error.
  console.error('Failed:', String(error && error.message ? error.message : error).split(uri).join('<MONGODB_URI>'));
  process.exit(1);
});
