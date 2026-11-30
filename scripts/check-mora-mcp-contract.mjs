#!/usr/bin/env node

import { readFile } from "node:fs/promises";

const endpoint = "https://app.mora-marketer.com/api/mcp";
const serverCardUrl =
  process.env.MORA_MCP_SERVER_CARD_URL ||
  "https://app.mora-marketer.com/.well-known/mcp/server-card.json";
const expectedTools = [
  "list_posts",
  "get_post_performance",
  "get_brand_profile",
  "get_brief_workspace",
  "list_products",
  "get_revenue_attribution",
  "list_projects",
  "list_audiences",
  "list_content_angles",
  "find_ads",
  "summarize_ad_patterns",
  "list_brief_runs",
  "get_paid_campaign_performance",
  "estimate_linkedin_audience",
  "get_linkedin_campaign_setup",
  "list_linkedin_matched_audiences",
  "get_linkedin_conversion_tracking",
  "get_workspace_insights",
  "get_paid_delivery_status",
  "get_paid_trend",
  "get_paid_audience_delivery",
  "get_conversion_setup",
  "get_creative_performance",
  "get_google_search_terms",
  "audit_paid_account",
  "list_workspaces",
  "list_campaign_ads",
  "get_campaign_ad",
  "plan_campaign",
  "list_campaign_draft_images",
  "prepare_campaign_ad",
  "save_board_draft",
  "get_board_brief",
  "update_board_brief",
  "get_board_performance",
  "prepare_linkedin_post",
  "get_linkedin_post_receipt",
  "prepare_linkedin_publication",
  "submit_approved_linkedin_publication",
  "list_ad_templates",
  "check_site_tracking",
  "check_landing_page",
  "check_copy",
  "get_skill",
  "search_tools",
  "describe",
];
const expectedWriteTools = [
  "prepare_campaign_ad",
  "save_board_draft",
  "update_board_brief",
  "prepare_linkedin_post",
  "prepare_linkedin_publication",
  "submit_approved_linkedin_publication",
];
const editingScopes = {
  prepare_campaign_ad: "mora.write.ad_drafts",
  save_board_draft: "mora.write.drafts",
  update_board_brief: "mora.write.briefs",
  prepare_linkedin_publication: "mora.publish.linkedin",
  submit_approved_linkedin_publication: "mora.publish.linkedin",
  prepare_linkedin_post: "mora.write.post_drafts",
};
const expectedResource = "mora://brand/voice";
const expectedPrompts = [
  "product_hunt_launch_week",
  "first_maker_comment",
  "write_like_what_worked",
  "marketing_performance_overview",
  "marketing_diagnosis",
];
const repositoryUrl =
  "https://github.com/Mora-AI-Content-Studio/mora-claude-plugin";
const contractPath = "docs/mcp-contract.json";
const architectureUrl =
  "https://github.com/Mora-AI-Content-Studio/mora-claude-plugin/blob/master/docs/mcp-architecture.md";
const protectedResourceUrl =
  "https://app.mora-marketer.com/.well-known/oauth-protected-resource";
const authorizationServerUrl =
  "https://app.mora-marketer.com/.well-known/oauth-authorization-server";

const readText = async (path) =>
  readFile(new URL(`../${path}`, import.meta.url), "utf8");
const currentVersion = JSON.parse(
  await readText(".claude-plugin/plugin.json"),
).version;
const failures = [];
const pass = (label) => console.log(`PASS ${label}`);
const fail = (label, detail) => failures.push(`${label}: ${detail}`);

let card;
try {
  const raw = process.env.MORA_MCP_SERVER_CARD_FILE
    ? await readFile(process.env.MORA_MCP_SERVER_CARD_FILE, "utf8")
    : await (async () => {
        const response = await fetch(serverCardUrl, {
          signal: AbortSignal.timeout(15_000),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.text();
      })();
  card = JSON.parse(raw);
} catch (error) {
  fail(
    "server card fetch/parse",
    error instanceof Error ? error.message : String(error),
  );
}

if (card) {
  const actualTools = card.capabilities?.tools?.map(({ name }) => name);
  const actualResources = card.capabilities?.resources?.map(({ uri }) => uri);
  const actualPrompts = card.capabilities?.prompts?.map(({ name }) => name);

  if (card.transport?.url === endpoint) pass("canonical remote MCP endpoint");
  else
    fail(
      "canonical remote MCP endpoint",
      `expected ${endpoint}, got ${card.transport?.url}`,
    );

  if (JSON.stringify(actualTools) === JSON.stringify(expectedTools))
    pass("tool inventory");
  else
    fail(
      "tool inventory",
      `expected ${expectedTools.join(", ")}, got ${actualTools?.join(", ")}`,
    );

  if (JSON.stringify(actualResources) === JSON.stringify([expectedResource]))
    pass("brand-voice resource");
  else
    fail(
      "brand-voice resource",
      `expected ${expectedResource}, got ${actualResources?.join(", ")}`,
    );

  if (JSON.stringify(actualPrompts) === JSON.stringify(expectedPrompts))
    pass("prompt inventory");
  else
    fail(
      "prompt inventory",
      `expected ${expectedPrompts.join(", ")}, got ${actualPrompts?.join(", ")}`,
    );

  const actualWrites = card.capabilities?.tools
    ?.filter(({ tier }) => tier === "mutate")
    .map(({ name }) => name);
  if (JSON.stringify(actualWrites) === JSON.stringify(expectedWriteTools))
    pass("public catalog exposes the declared write tools");
  else
    fail(
      "write tools",
      `expected only ${expectedWriteTools.join(", ")}, got ${actualWrites?.join(", ")}`,
    );

  for (const [name, scope] of Object.entries({
    ...editingScopes,
    get_board_performance: "mora.read.ads",
  })) {
    const tool = card.capabilities?.tools?.find((t) => t.name === name);
    if (tool?.requiredScope === scope) pass(name + " consent scope");
    else
      fail(
        name + " consent scope",
        "expected " + scope + ", got " + tool?.requiredScope,
      );
  }

  if (
    card.links?.some(
      ({ rel, href }) => rel === "repository" && href === repositoryUrl,
    )
  )
    pass("public repository link");
  else
    fail(
      "public repository link",
      `server card does not link ${repositoryUrl}`,
    );
}

try {
  const contract = JSON.parse(await readText(contractPath));
  const contractTools = contract.tools;
  const contractResources = contract.resources;
  const contractPrompts = contract.prompts;

  if (contract.endpoint === endpoint) pass("contract endpoint");
  else
    fail("contract endpoint", `expected ${endpoint}, got ${contract.endpoint}`);
  if (JSON.stringify(contractTools) === JSON.stringify(expectedTools))
    pass("contract tool inventory");
  else
    fail(
      "contract tool inventory",
      "checked-in contract differs from expected tools",
    );
  if (JSON.stringify(contractResources) === JSON.stringify([expectedResource]))
    pass("contract resource");
  else
    fail(
      "contract resource",
      "checked-in contract differs from expected resource",
    );
  if (JSON.stringify(contractPrompts) === JSON.stringify(expectedPrompts))
    pass("contract prompts");
  else
    fail(
      "contract prompts",
      "checked-in contract differs from expected prompts",
    );
  if (
    contract.authorization?.protectedResourceMetadata === protectedResourceUrl
  )
    pass("contract protected-resource metadata");
  else
    fail(
      "contract protected-resource metadata",
      `missing ${protectedResourceUrl}`,
    );
  if (
    contract.authorization?.authorizationServerMetadata ===
    authorizationServerUrl
  )
    pass("contract authorization-server metadata");
  else
    fail(
      "contract authorization-server metadata",
      `missing ${authorizationServerUrl}`,
    );
  if (
    contract.scope?.accountScoped === true &&
    contract.scope?.readOnly === false &&
    Object.values(editingScopes).every((scope) =>
      contract.authorization?.scopesSupported?.includes(scope),
    ) &&
    JSON.stringify(contract.scope?.writeTools) ===
      JSON.stringify(expectedWriteTools)
  )
    pass("contract safety scope");
  else
    fail(
      "contract safety scope",
      "contract must declare account-scoped access, the public write-tool inventory, and separate draft-write consent",
    );
} catch (error) {
  fail(
    "checked-in contract fetch/parse",
    error instanceof Error ? error.message : String(error),
  );
}

try {
  for (const method of ["GET", "DELETE"]) {
    const response = await fetch(endpoint, {
      method,
      signal: AbortSignal.timeout(15_000),
    });
    if (
      response.status === 405 &&
      (response.headers.get("allow") || "").includes("POST")
    )
      pass(`${method} transport boundary`);
    else
      fail(
        `${method} transport boundary`,
        `expected 405 with Allow containing POST, got ${response.status} / ${response.headers.get("allow")}`,
      );
  }
  const options = await fetch(endpoint, {
    method: "OPTIONS",
    signal: AbortSignal.timeout(15_000),
  });
  if (options.status === 204) pass("OPTIONS transport boundary");
  else
    fail("OPTIONS transport boundary", `expected 204, got ${options.status}`);
} catch (error) {
  fail(
    "transport boundary fetch",
    error instanceof Error ? error.message : String(error),
  );
}

for (const [label, path] of [
  ["README", "README.md"],
  ["Mora setup skill", "skills/mora-mcp-setup/SKILL.md"],
  ["Architecture", "docs/mcp-architecture.md"],
]) {
  const content = await readText(path);
  for (const tool of expectedTools) {
    if (!content.includes(`\`${tool}\``))
      fail(`${label} tool ${tool}`, "tool name is missing");
  }
  for (const prompt of expectedPrompts) {
    if (!content.includes(`\`${prompt}\``))
      fail(`${label} prompt ${prompt}`, "prompt name is missing");
  }
  if (!content.includes(expectedResource))
    fail(`${label} resource`, `missing ${expectedResource}`);
  if (!content.includes(endpoint))
    fail(`${label} endpoint`, `missing ${endpoint}`);
  if (!content.includes(repositoryUrl))
    fail(`${label} repository`, `missing ${repositoryUrl}`);
  if (label === "README" && !content.includes("docs/mcp-architecture.md"))
    fail(`${label} architecture link`, `missing ${architectureUrl}`);
  if (
    label === "Architecture" &&
    (!content.includes(protectedResourceUrl) ||
      !content.includes(authorizationServerUrl))
  )
    fail(`${label} discovery links`, "missing OAuth discovery links");
  if (/\b(five|Five|six|Six|nine|Nine)\s+(tools|total)\b/.test(content))
    fail(`${label} stale count`, "contains a five/six-tool reference");
  else pass(`${label} is synchronized to the current contract`);
}

for (const [label, path] of [
  ["Security policy", "SECURITY.md"],
  ["Contribution guide", "CONTRIBUTING.md"],
  ["Changelog", "CHANGELOG.md"],
]) {
  const content = await readText(path);
  if (!content.includes(repositoryUrl))
    fail(`${label} repository`, `missing ${repositoryUrl}`);
  if (label !== "Changelog" && !content.includes("mora.read"))
    fail(`${label} scope`, "missing mora.read safety boundary");
  if (label === "Changelog" && !content.includes(currentVersion))
    fail(
      `${label} version`,
      `missing current connector version ${currentVersion} (from plugin.json)`,
    );
  if (/\b(five|Five|six|Six|nine|Nine)\s+(tools|total)\b/.test(content))
    fail(`${label} stale count`, "contains a stale tool-count reference");
  else pass(`${label} is present`);
}

if (failures.length) {
  for (const failure of failures) console.error(`FAIL ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Mora MCP contract check passed against ${serverCardUrl}`);
}
