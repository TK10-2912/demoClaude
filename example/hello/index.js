const http = require('http');

function helloHandler(req, res) {
  const body = JSON.stringify({ hello: 'world' });
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.end(body);
}

if (require.main === module) {
  const server = http.createServer(helloHandler);
  const port = process.env.PORT || 3001;
  server.listen(port, () => {
    console.log(`example hello server listening on http://localhost:${port}/`);
  });
}

module.exports = { helloHandler };
