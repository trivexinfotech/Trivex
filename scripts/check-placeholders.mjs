import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const sitePath = path.join(root, "src", "data", "site.js");
const checkFiles = [
  path.join(root, "src", "data", "home.js"),
  path.join(root, "src", "data", "services.js"),
];

const warnings = [];

if (fs.existsSync(sitePath)) {
  const siteSrc = fs.readFileSync(sitePath, "utf8");
  const checks = [
    { pattern: /"Founder Name"/, label: 'founderName is still set to "Founder Name"' },
    { pattern: /"Your City & Remote Clients"/, label: 'serviceArea is still set to "Your City & Remote Clients"' },
    { pattern: /\+00 00000 00000/, label: "phoneDisplay is still a placeholder (+00 00000 00000)" },
    { pattern: /tel:\+000000000000/, label: "phoneHref is still a placeholder (tel:+000000000000)" },
    { pattern: /whatsappNumber:\s*"000000000000"/, label: "whatsappNumber is still 000000000000" },
    { pattern: /hello@example\.com/, label: "email is still hello@example.com" },
    { pattern: /https:\/\/example\.com/, label: "domainUrl is still https://example.com" },
    { pattern: /founderBio:\s*"[^"]*placeholder[^"]*"/i, label: "founderBio contains placeholder wording" },
  ];

  for (const check of checks) {
    if (check.pattern.test(siteSrc)) warnings.push(`[site.js] ${check.label}`);
  }
}

for (const filePath of checkFiles) {
  if (!fs.existsSync(filePath)) continue;
  const rel = path.relative(root, filePath);
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (/confirm before launch/i.test(line)) {
      warnings.push(`[${rel}:${idx + 1}] Item marked "confirm before launch"`);
    }
  });
}

if (warnings.length > 0) {
  console.warn("\n⚠️  TRIVEX PRE-BUILD PLACEHOLDER CHECK:");
  for (const w of warnings) console.warn(`   • ${w}`);
  console.warn("   Replace these in src/data/ before final launch.\n");
} else {
  console.log("✓ No placeholder markers found in src/data/.");
}
