/**
 * Gera build/portal-build.json: o "rótulo" do pacote que o Admin baixa.
 * O Admin usa este arquivo na página /documentation para mostrar a versão
 * publicada e os atalhos das seções, sem precisar ler o Docusaurus.
 *
 * Uso (depois do build): node scripts/write-build-info.mjs
 */
import { execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const docsDir = "docs";
const buildDir = "build";
const baseUrl = process.env.PORTAL_BASE_URL ?? "/portal/";

if (!existsSync(buildDir)) {
  console.error("Pasta build/ não encontrada. Rode `npm run build` antes.");
  process.exit(1);
}

// Uma seção por pasta de docs/ que tenha _category_.json (rótulo e posição).
const sections = readdirSync(docsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && existsSync(join(docsDir, entry.name, "_category_.json")))
  .map((entry) => {
    const category = JSON.parse(readFileSync(join(docsDir, entry.name, "_category_.json"), "utf8"));
    return {
      label: category.label ?? entry.name,
      position: category.position ?? 99,
      href: `${baseUrl}docs/${entry.name}`,
    };
  })
  .sort((a, b) => a.position - b.position)
  .map(({ label, href }) => ({ label, href }));

const commit =
  process.env.GITHUB_SHA ?? execSync("git rev-parse HEAD", { encoding: "utf8" }).trim();

const info = {
  commit: commit.slice(0, 7),
  builtAt: new Date().toISOString(),
  sections,
};

writeFileSync(join(buildDir, "portal-build.json"), `${JSON.stringify(info, null, 2)}\n`);
console.log(`portal-build.json: ${sections.length} seções, commit ${info.commit}`);
