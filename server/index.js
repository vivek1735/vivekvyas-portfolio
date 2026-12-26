'use strict';

const http = require('http');
const { PORT, HOST, SECURITY_HEADERS } = require('./config');
const { handleApi } = require('./api');
const { handleStatic } = require('./static');

function createAppServer() {
  return http.createServer((req, res) => {
    let urlPath;
    try {
      urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch (_) {
      res.writeHead(400, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, SECURITY_HEADERS));
      res.end('Bad Request');
      return;
    }

    if (urlPath.startsWith('/api/')) {
      return handleApi(req, res, urlPath);
    }

    return handleStatic(req, res, urlPath);
  });
}

function startServer(port = PORT, host = HOST) {
  const server = createAppServer();

  const onListen = () => {
    console.log(`Vivek Vyas portfolio running at http://localhost:${port}`);
  };
  if (host) server.listen(port, host, onListen);
  else server.listen(port, onListen);

  const shutdown = (signal) => {
    console.log(`\nReceived ${signal}, shutting down cleanly...`);
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 3000).unref();
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));

  return server;
}

if (require.main === module) {
  startServer();
}

module.exports = { createAppServer, startServer };
