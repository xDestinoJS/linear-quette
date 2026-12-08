import fs from "node:fs";
import path from "node:path";
import {
  checkHintAnswerLeak,
  scoreTextSlop,
} from "../src/lib/antiSlop.ts";

const chaptersDir = path.resolve(process.cwd(), "src/components/chapters");
const files = [
  "Day1Content.tsx",
  "Day2Content.tsx",
  "Day3Content.tsx",
  "Day4Content.tsx",
  "Day5Content.tsx",
  "Day6Content.tsx",
];

function stripJsxToParagraphs(source) {
  const text = source
    .replace(/<MathTex\s+tex=\{?"([^"]+)"\}?\s+block\s*\/>/g, (_, tex) => `$$${tex}$$`)
    .replace(/<MathTex\s+tex=\{?"([^"]+)"\}?\s*\/>/g, (_, tex) => `$${tex}$`)
    .replace(/<MathTex\s+block\s+tex=\{?"([^"]+)"\}?\s*\/>/g, (_, tex) => `$$${tex}$$`)
    .replace(/\{\s*" "\s*\}/g, " ")
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

  const chunks = [];
  for (const m of text.matchAll(
    /<(?:P|HandNote|H2|p|li|td)\b[^>]*>([\s\S]*?)<\/(?:P|HandNote|H2|p|li|td)>/g
  )) {
    const inner = m[1]
      .replace(/<[^>]+>/g, " ")
      .replace(/[{}]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (inner.length > 10) chunks.push(inner);
  }
  return chunks;
}

function extractBalancedProp(block, propName) {
  const re = new RegExp(`\\b${propName}=`);
  const match = re.exec(block);
  if (!match) return "";
  let i = match.index + match[0].length;
  const opener = block[i];
  if (opener === '"') {
    const end = block.indexOf('"', i + 1);
    return end === -1 ? "" : block.slice(i + 1, end);
  }
  if (opener === "{") {
    let depth = 1;
    i += 1;
    const start = i;
    while (i < block.length && depth > 0) {
      if (block[i] === "{") depth += 1;
      else if (block[i] === "}") depth -= 1;
      i += 1;
    }
    return block.slice(start, i - 1);
  }
  return "";
}

function cleanPropText(rawProp) {
  return rawProp
    .replace(/<MathTex\s+tex=\{?"([^"]+)"\}?\s*\/>/g, (_, tex) => `$${tex}$`)
    .replace(/<[^>]+>/g, " ")
    .replace(/[{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

let totalIssues = 0;
let totalHintLeaks = 0;

console.log("=== STUDY-APP (LINEAR-QUETTE) CHAPTER AUDIT (CRAMMY WRITER v4.3.1) ===\n");

for (const file of files) {
  const full = path.join(chaptersDir, file);
  const src = fs.readFileSync(full, "utf8");
  const chunks = stripJsxToParagraphs(src);
  const report = scoreTextSlop(chunks, 0, 0);

  // Split each <WorkedProblem ... /> block cleanly
  const blocks = src.split("<WorkedProblem").slice(1);
  const fileLeaks = [];
  for (const blk of blocks) {
    const endIdx = blk.indexOf("/>");
    const problemBody = endIdx === -1 ? blk : blk.slice(0, endIdx);
    const hintText = cleanPropText(extractBalancedProp(problemBody, "hint"));
    const ansText = cleanPropText(extractBalancedProp(problemBody, "answer"));
    if (hintText && ansText) {
      const leak = checkHintAnswerLeak(hintText, ansText);
      if (leak.leaked) {
        fileLeaks.push({ leakedTokens: leak.leakedTokens, hint: hintText.slice(0, 72) });
      }
    }
  }

  totalIssues += report.totalTells + report.longSentenceCount;
  totalHintLeaks += fileLeaks.length;

  console.log(
    `[${file}] words=${report.wordCount} | tells=${report.totalTells} (${report.tellsPer1000Words}/1k) | long=${report.longSentenceCount} | Flesch=${report.fleschKincaidEase} | depth=${report.lexicalDensityRatio} | ${report.qualityQuadrant} | hintLeaks=${fileLeaks.length}`
  );
  if (report.issues.length > 0) {
    for (const iss of report.issues) {
      console.log(`   - [${iss.kind}] ${iss.snippet}`);
    }
  }
  if (fileLeaks.length > 0) {
    for (const lk of fileLeaks) {
      console.log(`   - [hint_leak] tokens=${JSON.stringify(lk.leakedTokens)} hint="${lk.hint}..."`);
    }
  }
}

if (totalIssues > 0 || totalHintLeaks > 0) {
  console.error(
    `\nFAILED: ${totalIssues} style/cognitive issues and ${totalHintLeaks} hint leaks remain.`
  );
  process.exit(1);
}

console.log("\nALL 6 CHAPTERS + WORKED HINTS PASSED (0 tells, 0 long sentences, 0 hint leaks).");
