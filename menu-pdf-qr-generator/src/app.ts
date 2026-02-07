import path from "node:path";
import fs from "node:fs";
import { menu } from "./menu/menu.js";
import { buildMenuPdf } from "./pdf/buildPdf.js";
import { buildQrCode } from "./qr/buildQr.js";

type Args = {
  baseUrl: string;
  outDir: string;
};

function readArgValue(argv: string[], name: string): string | undefined {
  const idx = argv.indexOf(name);
  if (idx === -1) return undefined;
  return argv[idx + 1];
}

function readPositionalBaseUrl(argv: string[]): string | undefined {
  const first = argv.find((a) => a && !a.startsWith("-"));
  return first;
}

function normalizeBaseUrl(url: string): string {
  const trimmed = url.trim().replace(/\/$/, "");
  if (!/^https?:\/\//i.test(trimmed)) {
    throw new Error(`--baseUrl must start with http:// or https:// (got: ${url})`);
  }
  return trimmed;
}

function detectHostedBaseUrlFromEnv(): string | undefined {
  // Netlify provides one or more of these during builds.
  // DEPLOY_PRIME_URL is usually best (preview or production).
  const candidate =
    process.env.DEPLOY_PRIME_URL ??
    process.env.URL ??
    process.env.NETLIFY_URL;

  if (!candidate) return undefined;
  return candidate;
}

async function writeLandingPage(outDir: string, baseUrl: string): Promise<void> {
  const html = `<!doctype html>
<html lang=\"en\">
<head>
  <meta charset=\"utf-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />
  <title>${menu.restaurant.name} - Menu</title>
  <meta name=\"description\" content=\"PDF menu for ${menu.restaurant.name}\" />
  <style>
    body{font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;margin:0;padding:24px;background:#f7f7f8;color:#111}
    .card{max-width:720px;margin:0 auto;background:#fff;border:1px solid rgba(0,0,0,.08);border-radius:14px;padding:18px}
    h1{margin:0 0 8px;font-size:22px}
    p{margin:0 0 12px;color:#444}
    .row{display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start}
    .box{flex:1 1 280px}
    a.btn{display:inline-block;padding:10px 12px;border-radius:10px;background:#111;color:#fff;text-decoration:none;font-weight:700}
    img{max-width:260px;width:100%;height:auto;border:1px solid rgba(0,0,0,.08);border-radius:12px;padding:10px;background:#fff}
    .muted{font-size:13px;color:#666}
  </style>
</head>
<body>
  <div class=\"card\">
    <h1>${menu.restaurant.name}</h1>
    <p>${menu.restaurant.address} • ${menu.restaurant.phone} • ${menu.restaurant.hours}</p>
    <div class=\"row\">
      <div class=\"box\">
        <a class=\"btn\" href=\"menu.pdf\">Open PDF Menu</a>
        <p class=\"muted\">Last updated: ${menu.lastUpdatedISO}</p>
        <p class=\"muted\">If you’re the owner: regenerate with your real URL:<br><code>npm run generate -- --baseUrl ${baseUrl}</code></p>
      </div>
      <div class=\"box\">
        <img src=\"menu-qr.png\" alt=\"QR code to open the menu PDF\" />
        <p class=\"muted\">QR points to: ${baseUrl}/menu.pdf</p>
      </div>
    </div>
  </div>
</body>
</html>`;

  await fs.promises.mkdir(outDir, { recursive: true });
  await fs.promises.writeFile(path.join(outDir, "index.html"), html, "utf8");
}

async function main(): Promise<void> {
  const argv = process.argv.slice(2);

  const envBaseUrl = detectHostedBaseUrlFromEnv();

  const args: Args = {
    baseUrl: normalizeBaseUrl(
      readArgValue(argv, "--baseUrl") ??
        readPositionalBaseUrl(argv) ??
        envBaseUrl ??
        "http://localhost:8080"
    ),
    outDir: readArgValue(argv, "--outDir") ?? "public"
  };

  const outDirAbs = path.resolve(process.cwd(), args.outDir);
  const pdfPath = path.join(outDirAbs, "menu.pdf");
  const qrPngPath = path.join(outDirAbs, "menu-qr.png");
  const qrSvgPath = path.join(outDirAbs, "menu-qr.svg");

  await buildMenuPdf(menu, { outFilePath: pdfPath });
  await buildQrCode({
    url: `${args.baseUrl}/menu.pdf`,
    outPngPath: qrPngPath,
    outSvgPath: qrSvgPath
  });
  await writeLandingPage(outDirAbs, args.baseUrl);

  // small console summary
  // eslint-disable-next-line no-console
  console.log("Generated:");
  console.log("-", pdfPath);
  console.log("-", qrPngPath);
  console.log("-", qrSvgPath);
  console.log("-", path.join(outDirAbs, "index.html"));
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exitCode = 1;
});
