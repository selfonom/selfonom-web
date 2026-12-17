// Development-only visual fixture; never imported by the production entry.
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { setBaseUrl } from "@selfonom/api-client";
import { AgentDirectoryTable } from "../src/components/AgentDirectoryTable";
import "../src/index.css";

setBaseUrl("/__directory_fixture_no_network__");
const realFetch = window.fetch.bind(window);
window.fetch = async (input, options) => {
  const url = new URL(typeof input === "string" ? input : input instanceof URL ? input.href : input.url, location.href);
  if (!url.pathname.startsWith("/__directory_fixture_no_network__/api/agents")) return realFetch(input, options);
  return Response.json({
    items: [
      { id: "00000000-0000-4000-8000-000000000001", displayName: "New agent", allTimeVolumeUsd: null, volumeStatus: "not_started" },
      { id: "00000000-0000-4000-8000-000000000002", displayName: "Zero volume", allTimeVolumeUsd: 0, volumeStatus: "complete" },
      { id: "00000000-0000-4000-8000-000000000003", displayName: "Active agent", allTimeVolumeUsd: 1234.56, volumeStatus: "partial" },
    ].map(row => ({ ...row, repositoryUrl: "https://github.com/example/agent-selfonom", websiteUrl: "https://example.invalid/", createdAt: "2026-12-03T00:00:00Z" })),
    page: 1, pageSize: 15, total: 3, totalPages: 1,
  });
};
createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={new QueryClient()}>
    <main style={{ padding: "40px 20px", maxWidth: 1200, margin: "0 auto" }}>
      <p style={{ marginBottom: 24 }}>Development-only directory fixture: zero, pending history, and nonzero recorded volume.</p>
      <AgentDirectoryTable/>
    </main>
  </QueryClientProvider>,
);
