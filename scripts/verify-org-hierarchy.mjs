#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import {
  repoRoot, apiBase, loadManifest, topoSort, findCompanyId, listAgents,
  buildAgentMaps, verifyExpectedHierarchy, generateSqlRepair
} from "./lib/paperclip-org.mjs";

const args = process.argv.slice(2);
const companyIdArg = args.find(a => a.startsWith("--company-id="))?.split("=")[1];
const root = repoRoot();
const base = apiBase();
const manifest = loadManifest(root);
const agents = topoSort(manifest.agents);
const companyId = await findCompanyId({companyId: companyIdArg}, base, manifest);

const apiAgents = await listAgents(companyId, base);
const {slugToApi} = buildAgentMaps(apiAgents, agents);
const verification = verifyExpectedHierarchy(apiAgents, agents, slugToApi);
const outDir = path.join(root, "companies", "san-bernardo-ai-company", "runtime", "repair-output");
fs.mkdirSync(outDir, {recursive: true});
fs.writeFileSync(path.join(outDir, "last-verify-result.json"), JSON.stringify({companyId, verification}, null, 2));

if (!verification.ok) {
  fs.writeFileSync(path.join(outDir, "fix-org-hierarchy.sql"), generateSqlRepair(companyId, agents));
  console.error("FAIL: hierarchy is still flat/broken.");
  console.error(verification.problems.join("\n"));
  console.error(`SQL fallback generated: ${path.join(outDir, "fix-org-hierarchy.sql")}`);
  process.exit(2);
}

console.log("OK: Paperclip API exposes expected hierarchy.");
