// AI Pathfinder — tiny no-dependency server. Serves the site and (optionally) proxies a local Ollama for the AI mentor.
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 7460;
const OLLAMA = { host: '127.0.0.1', port: 11434 };
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json' };

function ollama(method, p, body, cb) {
  const req = http.request({ ...OLLAMA, method, path: p, headers: { 'Content-Type': 'application/json' } }, cb);
  req.on('error', () => cb(null));
  if (body) req.write(body);
  req.end();
  return req;
}

http.createServer((req, res) => {
  const url = req.url.split('?')[0];

  if (url === '/api/status') {
    res.setHeader('Content-Type', 'application/json');
    return ollama('GET', '/api/tags', null, r => {
      if (!r) return res.end(JSON.stringify({ ok: false }));
      let d = ''; r.on('data', c => d += c);
      r.on('end', () => {
        try {
          const names = (JSON.parse(d).models || []).map(m => m.name);
          const model = names.find(n => /qwen/i.test(n)) || names[0];
          global.MODEL = model; res.end(JSON.stringify({ ok: !!model, model }));
        } catch (e) { res.end(JSON.stringify({ ok: false })); }
      });
    });
  }

  if (url === '/api/chat' && req.method === 'POST') {
    let b = ''; req.on('data', c => b += c);
    req.on('end', () => {
      let msgs; try { msgs = JSON.parse(b).messages; } catch (e) { res.statusCode = 400; return res.end(); }
      if (!global.MODEL) { res.statusCode = 503; return res.end('no model'); }
      res.setHeader('Content-Type', 'application/x-ndjson');
      ollama('POST', '/api/chat', JSON.stringify({ model: global.MODEL, messages: msgs, stream: true }), r => {
        if (!r) { res.statusCode = 502; return res.end(); }
        r.pipe(res);
      });
    });
    return;
  }

  let f = decodeURIComponent(url === '/' ? '/index.html' : url);
  const full = path.join(__dirname, path.normalize(f));
  if (!full.startsWith(__dirname)) { res.statusCode = 403; return res.end(); }
  fs.readFile(full, (e, data) => {
    if (e) { res.statusCode = 404; return res.end('Not found'); }
    res.setHeader('Content-Type', (types[path.extname(full)] || 'application/octet-stream') + '; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    res.end(data);
  });
}).listen(PORT, '127.0.0.1', () => console.log('AI Pathfinder running at http://localhost:' + PORT));
