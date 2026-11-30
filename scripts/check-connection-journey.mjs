// Public first-use surfaces, exercised without credentials or customer data.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const site = "https://www.mora-marketer.com";
const app = "https://app.mora-marketer.com";
const help = site + "/help/connections/connect-claude";
const developer = site + "/developers/mcp";
const endpoint = app + "/api/mcp";
const cardUrl = app + "/.well-known/mcp/server-card.json";
const install = "claude plugin install mora";
const market =
  "claude plugin marketplace add https://github.com/Mora-AI-Content-Studio/mora-claude-plugin";
const local = (path) =>
  readFile(new URL("../" + path, import.meta.url), "utf8");
const cache = new Map();
function page(url) {
  if (!cache.has(url))
    cache.set(
      url,
      fetch(url, { signal: AbortSignal.timeout(20000) }).then(
        async (response) => {
          assert.equal(response.status, 200, url);
          return {
            body: await response.text(),
            type: response.headers.get("content-type") ?? "",
          };
        },
      ),
    );
  return cache.get(url);
}
const body = async (url) => (await page(url)).body;
const json = async (url) => JSON.parse(await body(url));
const readme = await local("README.md");
const skill = await local("skills/mora-mcp-setup/SKILL.md");
const contract = JSON.parse(await local("docs/mcp-contract.json"));
const checks = [
  [
    "Reader can find the help guide from the README",
    () => assert.ok(readme.includes(help)),
  ],
  [
    "Reader can find the public connection page from the README",
    () => assert.ok(readme.includes(developer)),
  ],
  [
    "Claude Code commands can be copied from the README",
    () => assert.ok(readme.includes(market) && readme.includes(install)),
  ],
  [
    "Setup skill offers the same customer help guide",
    () => assert.ok(skill.includes(help)),
  ],
  [
    "Human guide resolves to an article with the correct canonical URL",
    async () => {
      const r = await page(help);
      assert.match(r.type, /text\/html/);
      assert.ok(
        r.body.includes('rel="canonical" href="' + help + '"') &&
          r.body.includes("Connect Claude, Codex or ChatGPT to Mora"),
      );
    },
  ],
  [
    "Markdown guide is an article rather than an HTML fallback",
    async () =>
      assert.match(await body(help + ".md"), /^# Connect Claude, Codex or ChatGPT to Mora/m),
  ],
  [
    "Help article supplies the current server URL",
    async () => assert.ok((await body(help + ".md")).includes(endpoint)),
  ],
  [
    "Help article supplies both terminal commands",
    async () => {
      const s = await body(help + ".md");
      assert.ok(s.includes(market) && s.includes(install));
    },
  ],
  [
    "Help article explains first workspace creation",
    async () =>
      assert.match(await body(help + ".md"), /Create workspace and continue/i),
  ],
  [
    "Help article describes access for invited teammates",
    async () =>
      assert.match(
        await body(help + ".md"),
        /workspaces you were given|grant.*workspace/i,
      ),
  ],
  [
    "Related help articles return a Markdown heading",
    async () => {
      const links = [
        ...(await body(help + ".md")).matchAll(
          /\]\((https:\/\/www\.mora-marketer\.com\/help\/[\w/-]+)\)/g,
        ),
      ].map((match) => match[1]);
      assert.ok(links.length);
      for (const url of new Set(links))
        assert.match(await body(url + ".md"), /^# \S/m, url);
    },
  ],
  [
    "Developer page points back to the customer article",
    async () =>
      assert.ok(
        (await body(developer)).includes("/help/connections/connect-claude"),
      ),
  ],
  [
    "Developer page offers a copyable connector address and a working Claude setup target",
    async () => {
      const html = await body(developer);
      assert.match(
        html,
        /<button\b[^>]*aria-label="copy (?:the )?connector (?:url|address)"/i,
      );
      const hrefs = [
        ...html.matchAll(/<a\b[^>]*href="(https:\/\/claude\.ai\/[^"]+)"/g),
      ].map((match) => new URL(match[1].replaceAll("&amp;", "&")));
      assert.ok(
        hrefs.some((url) => url.searchParams.get("connectorUrl") === endpoint),
        "Claude setup must point to the production MCP endpoint",
      );
    },
  ],
  [
    "Marketing agent index links to the setup guide",
    async () =>
      assert.ok(
        (await body(site + "/llms.txt")).includes(
          "/help/connections/connect-claude",
        ),
      ),
  ],
  [
    "Auth guide identifies the hosted endpoint",
    async () => assert.ok((await body(site + "/auth.md")).includes(endpoint)),
  ],
  [
    "Plugin transport matches the hosted server card",
    async () =>
      assert.equal(
        JSON.parse(await local(".mcp.json")).mora.url,
        (await json(cardUrl)).transport.url,
      ),
  ],
  [
    "Server card sends people to the connection page",
    async () =>
      assert.ok(
        (await json(cardUrl)).links.some(
          (link) => link.rel === "help" && link.href === developer,
        ),
      ),
  ],
  [
    "First-use prompts refer to tools available in the public catalog",
    async () => {
      const tools = (await json(cardUrl)).capabilities.tools.map(
        (tool) => tool.name,
      );
      assert.ok(
        tools.includes("list_workspaces") && tools.includes("find_ads"),
      );
    },
  ],
  [
    "README catalog size agrees with the contract",
    () => {
      const counts = [
        ...readme.matchAll(/(?:lists |all )(\d+) (?:tools|read tools|descriptions)/g),
      ];
      assert.ok(counts.length);
      for (const match of counts)
        assert.equal(Number(match[1]), contract.tools.length);
    },
  ],
  [
    "Claude web compatibility has a dated verification record",
    () =>
      assert.ok(
        Object.values(contract.clientCompatibility.verified).some(
          (entry) => entry["claude-web"],
        ),
      ),
  ],
];
let passed = 0;
for (const [name, test] of checks) {
  try {
    await test();
    passed++;
    console.log("PASS", name);
  } catch (error) {
    console.error("FAIL", name, "—", error.message);
    process.exitCode = 1;
  }
}
console.log(passed + "/" + checks.length + " checks passed");
