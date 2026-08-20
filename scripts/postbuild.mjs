import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const outputRoot = path.resolve("_book");

const copiedConfig = path.join(outputRoot, "book.json");
if (fs.existsSync(copiedConfig)) {
  fs.rmSync(copiedConfig);
}

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(entryPath) : entryPath;
  });
}

const htmlFiles = walk(outputRoot).filter((file) => file.endsWith(".html"));

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const localized = html.replace('<html lang="" >', '<html lang="zh-Hant">');
  fs.writeFileSync(file, localized);
}

const brokenReferences = [];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const reference = match[1];

    if (/^(?:https?:|mailto:|data:|javascript:|#)/.test(reference)) {
      continue;
    }

    const target = fileURLToPath(new URL(reference, pathToFileURL(file)));
    const candidate = target.endsWith(path.sep)
      ? path.join(target, "index.html")
      : target;

    if (!fs.existsSync(candidate)) {
      brokenReferences.push(
        `${path.relative(outputRoot, file)} -> ${reference}`,
      );
    }
  }
}

if (brokenReferences.length > 0) {
  console.error("Broken local references:");
  console.error(brokenReferences.join("\n"));
  process.exit(1);
}

console.log(
  `Post-build check passed: ${htmlFiles.length} HTML pages, 0 broken local references.`,
);
