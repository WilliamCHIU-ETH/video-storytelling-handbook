import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const outputRoot = path.resolve("_book");
const zoomableImageSource = path.resolve("scripts/zoomable-image.js");
const zoomableImageOutput = path.join(
  outputRoot,
  "assets",
  "zoomable-image.js",
);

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

fs.mkdirSync(path.dirname(zoomableImageOutput), { recursive: true });
fs.copyFileSync(zoomableImageSource, zoomableImageOutput);

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const localized = html.replace('<html lang="" >', '<html lang="zh-Hant">');

  if (!localized.includes("markdown-section")) {
    fs.writeFileSync(file, localized);
    continue;
  }

  const scriptReference = path
    .relative(path.dirname(file), zoomableImageOutput)
    .split(path.sep)
    .join("/");
  const enhanced = localized.replace(
    "</body>",
    `    <script src="${scriptReference}" defer></script>\n\n</body>`,
  );

  fs.writeFileSync(file, enhanced);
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
