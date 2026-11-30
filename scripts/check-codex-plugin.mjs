// Offline install test by default. --live reuses the operator's signed-in Mora
// plugin for two read calls. Neither path starts a model turn.
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const live = process.argv.includes("--live");
const scratch = await mkdtemp(path.join(tmpdir(), "mora-codex-check-"));
const env = live ? process.env : { ...process.env, CODEX_HOME: scratch };
const cli = (...args) =>
  execFileSync("codex", args, {
    cwd: scratch,
    env,
    encoding: "utf8",
    timeout: 60000,
    stdio: ["ignore", "pipe", "pipe"],
  });

async function verify() {
  const manifest = JSON.parse(
    await readFile(path.join(root, ".codex-plugin/plugin.json")),
  );
  const claude = JSON.parse(
    await readFile(path.join(root, ".claude-plugin/plugin.json")),
  );
  assert.equal(manifest.version, claude.version);
  const skillDirs = await readdir(path.join(root, "skills"), {
    withFileTypes: true,
  });
  const skills = skillDirs
    .filter((x) => x.isDirectory())
    .map((x) => x.name)
    .sort();
  if (!live) {
    cli("plugin", "marketplace", "add", root);
    cli("plugin", "add", "mora@mora");
  }
  const { installed } = JSON.parse(
    cli("plugin", "list", "--marketplace", "mora", "--json"),
  );
  const plugin = installed.find(
    (item) => item.pluginId === "mora@mora" && item.enabled,
  );
  assert.ok(plugin, "Install and enable mora@mora before using --live.");
  assert.equal(plugin.version, manifest.version);
  const servers = JSON.parse(cli("mcp", "list", "--json"));
  assert.ok(
    servers.some(
      (s) =>
        s.name === "mora" &&
        s.enabled &&
        s.transport?.url === manifest.mcpServers.mora.url,
    ),
    "Installed plugin must register Mora’s endpoint.",
  );

  const proc = spawn("codex", ["app-server", "--listen", "stdio://"], {
    cwd: scratch,
    env,
    stdio: ["pipe", "pipe", "ignore"],
  });
  const stopped = new Promise((resolve) => proc.once("close", resolve));
  const pending = new Map();
  let nextId = 0;
  const send = (message) => proc.stdin.write(JSON.stringify(message) + "\n");
  const lines = createInterface({ input: proc.stdout });
  lines.on("line", (line) => {
    const msg = JSON.parse(line);
    if (msg.method && msg.id != null) {
      send({
        id: msg.id,
        error: {
          code: -32601,
          message: "Interactive requests are not supported by this check",
        },
      });
      return;
    }
    const request = pending.get(msg.id);
    if (!request) return;
    pending.delete(msg.id);
    if (msg.error) request.reject(new Error(msg.error.message));
    else request.resolve(msg.result);
  });
  proc.on("exit", () => {
    for (const request of pending.values())
      request.reject(new Error("Codex app server exited"));
    pending.clear();
  });
  const req = (method, params) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      pending.set(id, { resolve, reject });
      send({ id, method, params });
    });
  const timer = setTimeout(() => proc.kill(), 60000);
  try {
    await req("initialize", {
      clientInfo: { name: "mora_plugin_check", version: "1.0.0" },
      capabilities: { experimentalApi: true },
    });
    send({ method: "initialized" });
    const market = JSON.parse(
      cli("plugin", "marketplace", "list", "--json"),
    ).marketplaces.find((m) => m.name === "mora");
    const detail = await req("plugin/read", {
      marketplacePath: path.join(
        market.root,
        ".agents/plugins/marketplace.json",
      ),
      pluginName: "mora",
    });
    assert.deepEqual(
      detail.plugin.skills.map((s) => s.name).sort(),
      skills.map((name) => `mora:${name}`),
    );
    console.log(
      "PASS Codex installed",
      manifest.version,
      "and discovered",
      skills.length,
      "skills and the Mora MCP server.",
    );
    if (!live) return;
    const start = await req("thread/start", {
      cwd: scratch,
      ephemeral: true,
      approvalPolicy: "never",
      sandbox: "read-only",
    });
    const scope = { threadId: start.thread.id, server: "mora" };
    const list = await req("mcpServerStatus/list", {
      threadId: scope.threadId,
      serverName: "mora",
    });
    const server = list.data.find((s) => s.name === "mora");
    assert.ok(
      server?.tools?.list_workspaces && server.tools.get_skill,
      "Log in to Mora before the live check.",
    );
    const workspaces = await req("mcpServer/tool/call", {
      ...scope,
      tool: "list_workspaces",
      arguments: {},
    });
    assert.ok(
      !workspaces.isError &&
        Array.isArray(workspaces.structuredContent?.workspaces),
      "Expected a workspace list",
    );
    const skill = await req("mcpServer/tool/call", {
      ...scope,
      tool: "get_skill",
      arguments: {
        name: "ad-idea-board",
        file: "references/production-handoff.md",
      },
    });
    assert.ok(
      !skill.isError &&
        JSON.stringify(skill.structuredContent).includes(
          "Moving an idea into production",
        ),
    );
    console.log(
      "PASS Codex called list_workspaces and retrieved the production handoff.",
    );
  } finally {
    clearTimeout(timer);
    lines.close();
    proc.kill();
    await stopped;
  }
}
try {
  await verify();
} finally {
  await rm(scratch, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
