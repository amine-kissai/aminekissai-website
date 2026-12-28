// Shows the whole site on this computer, and on a phone on the same Wi-Fi:
//   node preview.mjs
// The AI key comes from the computer's AI_GATEWAY_API_KEY environment variable, or from .env.
// Without it, AImine gives a few prepared answers instead of real ones.
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { networkInterfaces } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const backend = join(root, "backend");
const frontend = join(root, "frontend");
const next = join(frontend, "node_modules", "next", "dist", "bin", "next");
const windows = process.platform === "win32";
const children = [];

function stop(code = 0) {
  for (const child of children) {
    // uv starts Python as a second process, so stop the whole tree on Windows.
    if (windows) spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"]);
    else child.kill();
  }
  process.exit(code);
}

function run(command, args, options) {
  const { status, error } = spawnSync(command, args, { stdio: "inherit", ...options });
  if (error || status) {
    console.error(`\n"${command} ${args.join(" ")}" failed. ${error?.message ?? ""}`);
    process.exit(1);
  }
}

function start(name, command, args, options) {
  const child = spawn(command, args, { stdio: ["ignore", "inherit", "inherit"], ...options });
  children.push(child);
  child.on("exit", (code) => {
    console.error(`\nThe ${name} stopped (code ${code}).`);
    stop(1);
  });
}

const settings = join(root, ".env");
const hasSettings = existsSync(settings);
const realAI =
  Boolean(process.env.AI_GATEWAY_API_KEY?.trim()) ||
  (hasSettings && /^AI_GATEWAY_API_KEY=\S/m.test(readFileSync(settings, "utf8")));
// uv's default hard links fail in folders synced by OneDrive.
if (windows) process.env.UV_LINK_MODE ??= "copy";
const siteEnv = { ...process.env, BACKEND_URL: "http://127.0.0.1:8000", NEXT_TELEMETRY_DISABLED: "1" };

run("uv", ["sync"], { cwd: backend });
if (!existsSync(next)) run("npm", ["ci"], { cwd: frontend, shell: windows });
run(process.execPath, [next, "build"], { cwd: frontend, env: siteEnv });

process.on("SIGINT", () => stop());
process.on("SIGTERM", () => stop());

const uvicorn = (app, port) => ["uvicorn", app, "--host", "127.0.0.1", "--port", port];
if (realAI) {
  start("backend", "uv", ["run", ...(hasSettings ? ["--env-file", settings] : []), ...uvicorn("main:app", "8000")], { cwd: backend });
} else {
  start("stand-in AI", "uv", ["run", ...uvicorn("tests.fake_gateway:app", "8100")], { cwd: backend });
  start("backend", "uv", ["run", ...uvicorn("main:app", "8000")], {
    cwd: backend,
    env: { ...process.env, AI_GATEWAY_API_KEY: "test", AI_BASE_URL: "http://127.0.0.1:8100/v1" },
  });
}
start("site", process.execPath, [next, "start", "-p", "3000"], { cwd: frontend, env: siteEnv });

const phones = Object.values(networkInterfaces())
  .flat()
  .filter((address) => address.family === "IPv4" && !address.internal && !address.address.startsWith("169.254."))
  .map((address) => `http://${address.address}:3000`);
setTimeout(() => {
  console.log(`\nOn this computer: http://localhost:3000`);
  console.log(`On a phone on the same Wi-Fi, one of: ${phones.join("  ")}`);
  console.log(realAI ? "AImine uses the real AI." : "AImine gives prepared answers, not real ones.");
  console.log("Press Ctrl+C to stop.\n");
}, 4000);
