import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

process.env.PORT ??= "1";
process.env.BASE_PATH ??= "/";
process.env.NODE_ENV = "production";

const server = await createServer({
  configFile: new URL("../vite.config.ts", import.meta.url).pathname,
  logLevel: "error",
  server: { middlewareMode: true },
  appType: "custom",
  optimizeDeps: { noDiscovery: true, include: [] },
});

try {
  const { SocialFooter } = await server.ssrLoadModule("/src/components/SocialFooter.tsx");
  const html = renderToStaticMarkup(createElement(SocialFooter));
  assert.match(html, /href="https:\/\/x\.com\/selfonom"/);
  assert.match(html, /href="https:\/\/github\.com\/selfonom"/);
  assert.match(html, /aria-label="Selfonom on X"/);
  assert.match(html, /aria-label="Selfonom on GitHub"/);
  assert.doesNotMatch(html, /<button\b| disabled(?:=| )/);
} finally {
  await server.close();
}
