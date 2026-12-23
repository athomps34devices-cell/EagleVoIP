import Fastify from "fastify";

const app = Fastify({
  logger: true
});

app.get("/", async () => ({
  name: "EagleVoIP",
  description: "Independent voice and messaging platform",
  status: "operational"
}));

app.get("/health", async () => ({
  status: "healthy",
  service: "eaglevoip",
  version: "0.1.0",
  timestamp: new Date().toISOString()
}));

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? "127.0.0.1";

function startServer(): void {
  app.listen({ port, host })
    .then(() => {
      app.log.info(`EagleVoIP listening at http://${host}:${port}`);
    })
    .catch((error) => {
      app.log.error(error);
      process.exit(1);
    });
}

startServer();