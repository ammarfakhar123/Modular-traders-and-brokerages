import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function applyRouteMetadata(html, route) {
  const safeTitle = escapeHtmlAttr(route.title);
  const safeDesc = escapeHtmlAttr(route.description);
  const safeUrl = escapeHtmlAttr(route.canonical);

  let updated = html;
  updated = updated.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  updated = updated.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  updated = updated.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeUrl}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeUrl}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  if (route.ogType) {
    updated = updated.replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:type" content="${escapeHtmlAttr(route.ogType)}" />`
    );
  }
  if (route.ogImage) {
    const safeImg = escapeHtmlAttr(route.ogImage);
    updated = updated.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${safeImg}" />`
    );
    updated = updated.replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${safeImg}" />`
    );
  }
  if (route.schema) {
    const jsonText = JSON.stringify(route.schema, null, 2);
    updated = updated.replace(
      /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json">\n${jsonText}\n    </script>`
    );
  }
  return updated;
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Client build template not found at ${templatePath}`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  if (!template.includes('<!--app-html-->')) {
    throw new Error('Placeholder <!--app-html--> not found in dist/index.html');
  }

  const entryServerPath = path.join(ssrDir, 'entry-server.js');
  const { render, getPrerenderRoutes } = await import(pathToFileURL(entryServerPath).href);
  const routes = getPrerenderRoutes();

  for (const route of routes) {
    const appHtml = render(route.path);
    const withHtml = template.replace('<!--app-html-->', appHtml);
    const finalHtml = applyRouteMetadata(withHtml, route);

    const outPath =
      route.path === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, `${route.path.replace(/^\/+/, '')}.html`);

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, finalHtml, 'utf-8');
    console.log(`[prerender] ${route.path} -> ${path.relative(rootDir, outPath)}`);
  }

  // Clean up temporary SSR bundle output
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`[prerender] Completed ${routes.length} routes cleanly.`);
}

main().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
