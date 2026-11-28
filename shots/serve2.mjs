import http from 'http';
import fs from 'fs';
import path from 'path';
const root = path.resolve(process.argv[2]);
const port = Number(process.argv[3]);
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
http.createServer((q, r) => {
  let f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (f === root || f.endsWith(path.sep)) f = path.join(root, 'index.html');
  fs.readFile(f, (e, d) => {
    if (e) { r.writeHead(404); r.end('not found'); return; }
    r.writeHead(200, { 'Content-Type': mime[path.extname(f)] || 'application/octet-stream' });
    r.end(d);
  });
}).listen(port);
