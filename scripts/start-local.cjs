const net = require("net");
const { startServer } = require("../server");

async function findFreePort(candidates) {
  for (const port of candidates) {
    const available = await isPortAvailable(port);
    if (available) {
      return port;
    }
  }
  throw new Error("No free port found");
}

function isPortAvailable(port) {
  return new Promise((resolve) => {
    const tester = net.createServer();
    tester.once("error", () => resolve(false));
    tester.once("listening", () => {
      tester.close(() => resolve(true));
    });
    tester.listen(port);
  });
}

async function main() {
  const preferredPorts = [3000, 3001, 3333, 3339, 4000, 5173];
  const port = await findFreePort(preferredPorts);
  startServer(port);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
