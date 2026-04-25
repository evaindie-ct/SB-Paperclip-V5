#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import {
  repoRoot, apiBase, loadManifest, topoSort, request, listAgents,
  buildAgentMaps, patchOneParent, verifyExpectedHierarchy, generateSqlRepair
} from "./lib/paperclip-org.mjs";

const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");
const hireFlow = args.has("--hire-flow");
const root = repoRoot();
const base = apiBase();
const manifest = loadManifest(root);
const agents = topoSort(manifest.agents);

function inferId(response) {
  return response?.id || response?.agent?.id || response?.draftAgent?.id || response?.agentId || response?.newAgentId || response?.data?.id || response?.data?.agent?.id;
}

if (dryRun) {
  console.log("DRY RUN: create company + agents + FORCE org hierarchy repair");
  console.log(JSON.stringify(manifest.company, null, 2));
  console.log(`Agents: ${agents.length}`);
  for (const [i, a] of agents.entries()) {
    console.log(`${i + 1}. ${a.name} (${a.slug}) -> ${a.paperclipReportsTo || "ROOT"}`);
  }
  console.log("\nThis v5 seed does NOT trust Paperclip import to apply hierarchy.");
  console.log("It creates agents, then patches parent links by actual IDs, then verifies the org is not flat.");
  process.exit(0);
}

console.log(`Creating company at ${base} ...`);
const companyRes = await request("POST", `${base}/companies`, {
  name: manifest.company.name,
  description: manifest.company.description,
  goal: manifest.company.goal,
});
const company = companyRes.json;
const companyId = inferId(company) || company?.company?.id || company?.companyId;
if (!companyId) throw new Error(`Could not infer company id from response: ${JSON.stringify(company, null, 2)}`);
console.log(`Company created: ${companyId}`);

const idBySlug = {};
for (const a of agents) {
  const reportsToId = a.paperclipReportsTo ? idBySlug[a.paperclipReportsTo] : null;
  const commonPayload = {
    name: a.name,
    role: a.role,
    title: a.title,
    reportsTo: reportsToId,
    reports_to: reportsToId,
    capabilities: Array.isArray(a.capabilities) ? a.capabilities.join("\n") : String(a.capabilities || ""),
    budgetMonthlyCents: a.budgetMonthlyCents,
  };

  let createdRes;
  if (hireFlow) {
    createdRes = await request("POST", `${base}/companies/${companyId}/agent-hires`, commonPayload);
  } else {
    createdRes = await request("POST", `${base}/companies/${companyId}/agents`, {
      ...commonPayload,
      adapterType: a.adapterType,
      adapterConfig: a.adapterConfig,
      contextMode: a.contextMode,
      heartbeatSchedule: a.heartbeatSchedule,
    });
  }

  const created = createdRes.json;
  const id = inferId(created);
  if (!id) {
    console.log(`Created response for ${a.slug} did not expose id clearly:`);
    console.log(JSON.stringify(created, null, 2));
    throw new Error(`Cannot continue because child reportsTo resolution needs id for ${a.slug}`);
  }
  idBySlug[a.slug] = id;
  console.log(`Created ${a.slug} -> ${id} reportsTo=${reportsToId || "ROOT"}`);
}

console.log("\nForcing org hierarchy with parent IDs after creation...");
let failures = 0;
for (const a of agents) {
  if (!a.paperclipReportsTo) continue;
  const childId = idBySlug[a.slug];
  const parentId = idBySlug[a.paperclipReportsTo];
  const result = await patchOneParent({companyId, childId, parentId, base});
  if (result.ok) {
    console.log(`Linked ${a.slug} -> ${a.paperclipReportsTo} via ${result.method} ${result.url}`);
  } else {
    failures++;
    console.error(`FAILED to link ${a.slug} -> ${a.paperclipReportsTo}`);
    console.error(result.failures.slice(-10).join("\n"));
  }
}

console.log("\nVerifying hierarchy...");
try {
  const apiAgents = await listAgents(companyId, base);
  const {slugToApi} = buildAgentMaps(apiAgents, agents);
  const verification = verifyExpectedHierarchy(apiAgents, agents, slugToApi);
  const outDir = path.join(root, "companies", "san-bernardo-ai-company", "runtime", "repair-output");
  fs.mkdirSync(outDir, {recursive: true});
  fs.writeFileSync(path.join(outDir, "last-seed-result.json"), JSON.stringify({companyId, idBySlug, verification}, null, 2));
  if (!verification.ok || failures > 0) {
    const sql = generateSqlRepair(companyId, agents);
    fs.writeFileSync(path.join(outDir, "fix-org-hierarchy.sql"), sql);
    console.error("\nORG VERIFY FAILED. Paperclip is still flat or API does not expose parent links.");
    console.error(`Repair SQL written to: ${path.join(outDir, "fix-org-hierarchy.sql")}`);
    console.error("Run scripts/repair-org-hierarchy.mjs with PAPERCLIP_COOKIE, or apply the SQL directly to local Paperclip DB.");
    console.error("Problems:");
    console.error(verification.problems.join("\n"));
    process.exit(2);
  }
  console.log("OK: hierarchy verified. Org chart should not be flat.");
  console.log(JSON.stringify({companyId, idBySlug}, null, 2));
} catch (err) {
  const outDir = path.join(root, "companies", "san-bernardo-ai-company", "runtime", "repair-output");
  fs.mkdirSync(outDir, {recursive: true});
  fs.writeFileSync(path.join(outDir, "fix-org-hierarchy.sql"), generateSqlRepair(companyId, agents));
  console.error(`Verification failed: ${err.message}`);
  console.error(`Repair SQL written to: ${path.join(outDir, "fix-org-hierarchy.sql")}`);
  process.exit(2);
}
