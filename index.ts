const server = Bun.serve({
  port: process.env.PORT ?? 3000,
  async fetch(req) {
    return new Response("Bun está funcionando!");
  }
});

console.log(`Servidor ejecutándose en ${server.url}:${server.port} host ${server.hostname}` );