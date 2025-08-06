const { MCPServer } = require('@hubspot/mcp-server');
const http = require('http');

const PORT = process.env.PORT || 8080;

const server = new MCPServer();

// Define a simple SSE endpoint
server.addEndpoint('/sse', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive'
  });

  let counter = 0;
  const interval = setInterval(() => {
    counter++;
    res.write(`data: ${JSON.stringify({ message: 'Hello from MCP Server', counter: counter })}\n\n`);
  }, 1000);

  req.on('close', () => {
    clearInterval(interval);
    res.end();
  });
});

const httpServer = http.createServer(server.handleRequest);

httpServer.listen(PORT, () => {
  console.log(`MCP Server listening on port ${PORT}`);
  console.log(`Access SSE endpoint at http://localhost:${PORT}/sse`);
});
