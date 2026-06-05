const fs = require("fs");
const path = require("path");
const net = require("net");

const ROOT_DIR = path.join(__dirname, "..");
const LLM_ENV_FILE = path.join(ROOT_DIR, ".env.llm.local");

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return;
  }

  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      return;
    }

    const separator = trimmed.indexOf("=");
    if (separator === -1) {
      return;
    }

    const key = trimmed.slice(0, separator).trim();
    const rawValue = trimmed.slice(separator + 1).trim();
    const value = rawValue.replace(/^['"]|['"]$/g, "");

    if (key && !process.env[key]) {
      process.env[key] = value;
    }
  });
}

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
  loadEnvFile(LLM_ENV_FILE);
  const { startServer } = require("../server");

  const requestedPort = Number(process.env.PORT || 3566);
  const preferredPorts = [requestedPort, 3567, 3568, 4000, 5173];
  const port = await findFreePort(preferredPorts);

  process.env.PORT = String(port);

  if (!process.env.LLM_API_KEY || process.env.LLM_API_KEY === "your_api_key_here") {
    console.warn(`[start-cloud] ${path.basename(LLM_ENV_FILE)} still uses a placeholder API key. The server will fall back to local responses.`);
  }

  if (!process.env.LLM_MODEL) {
    console.warn("[start-cloud] LLM_MODEL is empty. The server will fall back to local responses.");
  }

  startServer(port);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
