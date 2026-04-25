#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { repoRoot, loadManifest, topoSort, generateSqlRepair } from "./lib/paperclip-org.mjs";

const args = process.argv.slice(2);
const companyId = args.find(a => a.startsWith("--company-id="))?.split("=")[1] || process.env.PAPERCLIP_COMPANY_ID || "REPLACE_WITH_COMPANY_ID";
const root = repoRoot();
const manifest = loadManifest(root);
const agents = topoSort(manifest.agents);
const outDir = path.join(root, "companies", "san-bernardo-ai-company", "runtime", "repair-output");
fs.mkdirSync(outDir, {recursive: true});
const out = path.join(outDir, "fix-org-hierarchy.sql");
fs.writeFileSync(out, generateSqlRepair(companyId, agents));
console.log(out);
