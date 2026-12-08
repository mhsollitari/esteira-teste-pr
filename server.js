const http = require('http');
http.createServer((req, res) => {
  if (req.url === '/health') { res.end('ok'); return; }
  res.end('hello esteira');
}).listen(8080);
// mudanca de teste
// segundo commit de teste
