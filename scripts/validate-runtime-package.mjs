#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const companyDir = path.join(root, "companies", "san-bernardo-ai-company");
const agentsDir = path.join(companyDir, "agents");
const manifestFull = path.join(companyDir, "runtime", "paperclip-runtime-manifest.full-36.json");
const manifestImportable = path.join(companyDir, "runtime", "paperclip-runtime-manifest.importable-35.json");

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  process.exitCode = 1;
}

function exists(p, label) {
  if (!fs.existsSync(p)) fail(`Missing ${label}: ${p}`);
}

exists(path.join(companyDir, "COMPANY.md"), "COMPANY.md");
exists(path.join(companyDir, "AGENTS.md"), "AGENTS.md");
exists(path.join(companyDir, "GOALS.md"), "GOALS.md");
exists(path.join(companyDir, "PROJECTS.md"), "PROJECTS.md");
exists(path.join(companyDir, "TASKS.md"), "TASKS.md");
exists(manifestFull, "full runtime manifest");
exists(manifestImportable, "importable runtime manifest");

for (const file of ["seed-company-and-force-org.mjs", "repair-org-hierarchy.mjs", "verify-org-hierarchy.mjs", "generate-org-sql-fix.mjs", "lib/paperclip-org.mjs"]) {
  exists(path.join(root, "scripts", file), `v5 hierarchy script ${file}`);
}


const slugs = fs.readdirSync(agentsDir).filter((f) => fs.statSync(path.join(agentsDir, f)).isDirectory()).sort();
console.log(`Active agent folders: ${slugs.length}`);

let bad = 0;
for (const slug of slugs) {
  const dir = path.join(agentsDir, slug);
  for (const file of ["AGENTS.md", "instructions.md", "runtime.json"]) {
    if (!fs.existsSync(path.join(dir, file))) {
      console.error(`Missing ${slug}/${file}`);
      bad++;
    }
  }
  if (fs.existsSync(path.join(dir, "runtime.json"))) {
    const rt = JSON.parse(fs.readFileSync(path.join(dir, "runtime.json"), "utf8"));
    for (const key of ["name", "slug", "role", "title", "capabilities", "adapterType", "adapterConfig", "budgetMonthlyCents", "contextMode", "heartbeatSchedule", "tools", "permissions"]) {
      if (!(key in rt)) {
        console.error(`Missing runtime key ${key} in ${slug}/runtime.json`);
        bad++;
      }
    }
  }
}
const full = JSON.parse(fs.readFileSync(manifestFull, "utf8"));
const imp = JSON.parse(fs.readFileSync(manifestImportable, "utf8"));
console.log(`Runtime manifest agents: ${full.agents.length}`);
console.log(`Importable runtime agents: ${imp.agents.length}`);

if (slugs.length !== 36) fail(`Expected 36 agent folders, got ${slugs.length}`);
if (full.agents.length !== 36) fail(`Expected 36 full runtime agents, got ${full.agents.length}`);
if (imp.agents.length !== 35) fail(`Expected 35 importable runtime agents, got ${imp.agents.length}`);
if (bad > 0) fail(`${bad} validation errors found`);

if (!process.exitCode) {
  console.log("OK: runtime package is structurally complete.");
}
