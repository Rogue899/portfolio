// Load environment variables before handling requests
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
dotenv.config();

import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import desktopHandler from './api/desktop.js';
import loginHandler from './api/auth/login.js';
import verifyHandler from './api/auth/verify.js';
import fileHandler from './api/files/[fileId].js';
import fileHistoryHandler from './api/files/[fileId]/history.js';
import fileAccessLogsHandler from './api/files/[fileId]/access-logs.js';
import fileTestHandler from './api/files/test.js';
import linkedinProfileHandler from './api/linkedin-profile.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const DATA_FILE = path.join(__dirname, 'desktop-data.json');
const FILES_DIR = path.join(__dirname, 'files');

// Middleware
app.use(cors());
app.use(express.json());

// Adapt Express req/res to Vercel serverless handler signature without mutating Express 5's read-only req.query
function runServerless(handler) {
  return (req, res, next) => {
    const mergedQuery = { ...req.query, ...req.params };
    const vercelReq = Object.create(req, {
      query: { value: mergedQuery, enumerable: true, configurable: true }
    });
    Promise.resolve(handler(vercelReq, res)).catch(next);
  };
}

function ensureLocalStorage() {
  if (!fs.existsSync(FILES_DIR)) {
    fs.mkdirSync(FILES_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ iconPositions: {}, desktopItems: [] }));
  }
}

// Desktop state routes (MongoDB via Vercel handler when MONGODB_URI is set, local file fallback otherwise)
app.all('/api/desktop', (req, res, next) => {
  if (process.env.MONGODB_URI) {
    return runServerless(desktopHandler)(req, res, next);
  }
  ensureLocalStorage();
  if (req.method === 'GET') {
    try {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      return res.json(JSON.parse(data));
    } catch (error) {
      console.error('Error reading desktop data:', error);
      return res.json({ iconPositions: {}, desktopItems: [] });
    }
  }
  if (req.method === 'POST') {
    try {
      const { iconPositions, desktopItems } = req.body || {};
      const data = {
        iconPositions: iconPositions || {},
        desktopItems: desktopItems || []
      };
      fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
      return res.json({ success: true, message: 'Desktop data saved' });
    } catch (error) {
      console.error('Error saving desktop data:', error);
      return res.status(500).json({ success: false, error: error.message });
    }
  }
  return res.status(405).json({ error: 'Method not allowed' });
});

// Auth & profile routes (same handlers as Vercel serverless functions)
app.all('/api/auth/login', runServerless(loginHandler));
app.all('/api/auth/verify', runServerless(verifyHandler));
app.all('/api/linkedin-profile', runServerless(linkedinProfileHandler));
app.all('/api/files/test', runServerless(fileTestHandler));

// File history & access logs (must be registered before /api/files/:fileId)
app.all('/api/files/:fileId/history', runServerless(fileHistoryHandler));
app.all('/api/files/:fileId/access-logs', runServerless(fileAccessLogsHandler));

// File CRUD routes (MongoDB via Vercel handler when MONGODB_URI is set, local file fallback otherwise)
app.all('/api/files/:fileId', (req, res, next) => {
  if (process.env.MONGODB_URI) {
    return runServerless(fileHandler)(req, res, next);
  }
  ensureLocalStorage();
  const { fileId } = req.params;
  // The fileId becomes a file name: allow only plain ids, so no "../" can leave FILES_DIR.
  if (typeof fileId !== 'string' || !/^[A-Za-z0-9_-]{1,100}$/.test(fileId)) {
    return res.status(400).json({ error: 'Invalid fileId' });
  }
  const filePath = path.join(FILES_DIR, `${fileId}.txt`);
  if (!path.resolve(filePath).startsWith(path.resolve(FILES_DIR) + path.sep)) {
    return res.status(400).json({ error: 'Invalid fileId' });
  }

  if (req.method === 'GET') {
    try {
      if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, 'utf8');
        return res.json({ fileId, content });
      }
      return res.json({ fileId, content: '' });
    } catch (error) {
      console.error('Error reading file:', error);
      return res.status(500).json({ error: 'Failed to read file' });
    }
  }

  if (req.method === 'POST') {
    try {
      const { fileName, content } = req.body || {};
      fs.writeFileSync(filePath, content || '', 'utf8');
      return res.json({
        success: true,
        message: 'File saved',
        fileId,
        fileName
      });
    } catch (error) {
      console.error('Error saving file:', error);
      return res.status(500).json({ error: 'Failed to save file' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        return res.json({ success: true, message: 'File deleted' });
      }
      return res.status(404).json({ error: 'File not found' });
    } catch (error) {
      console.error('Error deleting file:', error);
      return res.status(500).json({ error: 'Failed to delete file' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  console.log(`MongoDB: ${process.env.MONGODB_URI ? 'Configured' : 'Not configured (using local file fallback)'}`);
});
