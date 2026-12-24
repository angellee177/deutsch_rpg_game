// A tiny web server for playing and testing on your own computer: npm start, then open http://localhost:8080
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.mp3': 'audio/mpeg',
  '.wasm': 'application/wasm'
};

function serve(port = 0) {
  const server = http.createServer((req, res) => {
    const name = decodeURIComponent(req.url.split('?')[0]);
    const file = path.join(ROOT, name === '/' ? 'index.html' : name);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { 'Content-Type': `${TYPES[path.extname(file)] || 'text/plain'}; charset=utf-8` });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise(done => server.listen(port, '127.0.0.1', () => done(server)));
}

module.exports = { serve };
if (require.main === module) serve(8080).then(() => console.log('Open http://localhost:8080'));
