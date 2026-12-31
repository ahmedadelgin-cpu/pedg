import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

// Prevent serving server/config files or hidden dotfiles directly
app.use((req, res, next) => {
  let reqPath;
  try {
    reqPath = decodeURIComponent(req.path);
  } catch {
    return res.status(400).end();
  }
  const blocked = new Set([
    '/server.js',
    '/package.json',
    '/package-lock.json',
    '/metadata.json'
  ]);
  if (
    blocked.has(reqPath) ||
    reqPath === '/node_modules' ||
    reqPath.startsWith('/node_modules/') ||
    reqPath.split('/').some((seg) => seg.startsWith('.') && seg.length > 1)
  ) {
    return res.status(404).end();
  }
  next();
});

app.use(express.static(__dirname, { index: 'index.html' }));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
