const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 5500;
const DIRECTORY = __dirname;

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.woff': 'application/font-woff',
  '.ttf': 'application/font-ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.otf': 'application/font-otf',
  '.wasm': 'application/wasm'
};

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  let parsedUrl = url.parse(req.url, true);
  let pathname = `.${parsedUrl.pathname}`;

  if (pathname === './') {
    pathname = './index.html';
  }

  const ext = path.parse(pathname).ext;
  const filePath = path.join(DIRECTORY, pathname);

  fs.exists(filePath, (exists) => {
    if (!exists) {
      res.statusCode = 404;
      res.end('404 - File not found!');
      return;
    }

    if (fs.statSync(filePath).isDirectory()) {
      filePath += '/index.html';
    }

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.statusCode = 500;
        res.end(`Server error: ${err}`);
        return;
      }

      res.statusCode = 200;
      res.setHeader('Content-Type', mimeTypes[ext] || 'text/plain');
      res.end(data);
    });
  });
});

server.listen(PORT, () => {
  const serverUrl = `http://localhost:${PORT}`;
  console.log(`\n🌍 Server berjalan di: ${serverUrl}`);
  console.log(`📁 Direktori: ${DIRECTORY}`);
  console.log(`Press Ctrl+C untuk menghentikan server\n`);
});