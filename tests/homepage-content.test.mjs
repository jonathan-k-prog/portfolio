import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const page = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");

[
  "Concepteur logiciel",
  "HELMo Liege",
  "Flowlysis",
  "1 an",
  "Bachelier en developpement d&apos;application",
  "Developpement logiciel",
  "Technologies",
  "Home App",
  "Angular",
  "Vue",
  "Nuxt",
  "MSSQL",
  "GitHub",
  "GitLab",
  "JetBrains",
  "Azure",
].forEach((text) => {
  assert.match(page, new RegExp(text), `Expected homepage to contain "${text}"`);
});

assert.match(layout, /Portfolio/, "Expected metadata title to mention the portfolio");
