#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import {
  repoRoot, apiBase, loadManifest, topoSort, findCompanyId, listAgents,
  buildAgentMaps, patchOneParent, verifyExpectedHierarchy, generateSqlRepair, idOf
} from "./lib/paperclip-org.mjs";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const companyIdArg = args.find(a => a.startsWith("--company-id="))?.split("=")[1];
const root = repoRoot();
const base = apiBase();
const manifest = loadManifest(root);
const agents = topoSort(manifest.agents);
const companyId = await findCompanyId({companyId: companyIdArg}, base, manifest);

console.log(`Repairing org hierarchy for company: ${companyId}`);
const apiAgents = await listAgents(companyId, base);
const {slugToApi} = buildAgentMaps(apiAgents, agents);

const edges = agents.filter(a => a.paperclipReportsTo);
console.log(`Found ${apiAgents.length} Paperclip agents. Expected importable workers: ${agents.length}. Edges to repair: ${edges.length}`);

if (dryRun) {
  for (const a of edges) {
    const child = slugToApi.get(a.slug);
    const parent = slugToApi.get(a.paperclipReportsTo);
    console.log(`${a.name} (${idOf(child)}) -> ${manifest.agents.find(x => x.slug === a.paperclipReportsTo)?.name} (${idOf(parent)})`);
  }
  process.exit(0);
}

let failures = [];
for (const a of edges) {
  const child = slugToApi.get(a.slug);
  const parent = slugToApi.get(a.paperclipReportsTo);
  const result = await patchOneParent({companyId, childId: idOf(child), parentId: idOf(parent), base});
  if (result.ok) {
    console.log(`OK ${a.name} -> ${manifest.agents.find(x => x.slug === a.paperclipReportsTo)?.name}`);
  } else {
    failures.push({child: a.name, parent: a.paperclipReportsTo, failures: result.failures});
    console.error(`FAIL ${a.name} -> ${a.paperclipReportsTo}`);
  }
}

const outDir = path.join(root, "companies", "san-bernardo-ai-company", "runtime", "repair-output");
fs.mkdirSync(outDir, {recursive: true});
fs.writeFileSync(path.join(outDir, "fix-org-hierarchy.sql"), generateSqlRepair(companyId, agents));

const refreshed = await listAgents(companyId, base);
const refreshedMaps = buildAgentMaps(refreshed, agents);
const verification = verifyExpectedHierarchy(refreshed, agents, refreshedMaps.slugToApi);
fs.writeFileSync(path.join(outDir, "last-repair-result.json"), JSON.stringify({companyId, failures, verification}, null, 2));

if (failures.length || !verification.ok) {
  console.error("\nORG REPAIR DID NOT VERIFY.");
  if (failures.length) console.error(`API patch failures: ${failures.length}`);
  if (verification.problems.length) console.error(verification.problems.join("\n"));
  console.error(`SQL fallback generated: ${path.join(outDir, "fix-org-hierarchy.sql")}`);
  console.error("\nLikely cause: Paperclip board/admin auth blocks agent hierarchy updates.");
  console.error("Set PAPERCLIP_COOKIE from your logged-in browser session in .env and rerun, or apply the SQL fallback.");
  process.exit(2);
}

console.log("OK: hierarchy repaired and verified.");
