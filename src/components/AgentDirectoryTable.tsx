import { useEffect, useState } from "react";
import { useListAgents } from "@selfonom/api-client";
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import { directoryVolumePresentation } from "./directory-volume";
import { formatUtcDate } from "../lib/utc-date";

function AgentDirectoryLogo({ name, websiteUrl, agentId }: { name: string; websiteUrl: string; agentId: string }) {
  const [image, setImage] = useState<{ src: string; fallback: string | null; isSelfonomDefault: boolean } | null>(null);

  useEffect(() => {
    setImage(null);
    let baseUrl: URL;
    try {
      baseUrl = new URL(websiteUrl);
      if (baseUrl.protocol !== "https:" || !baseUrl.hostname.endsWith(".github.io")) return;
      if (!baseUrl.pathname.endsWith("/")) baseUrl.pathname += "/";
    } catch {
      return;
    }

    let active = true;
    const controller = new AbortController();
    const defaultLogo = new URL("/selfonom-cat-mark.png?v=3", window.location.href).href;
    void fetch(new URL("selfonom-agent.json", baseUrl), { cache: "force-cache", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Agent branding is not available yet.");
        const config = await response.json() as { logoFileName?: unknown };
        const fileName = typeof config.logoFileName === "string"
          && /^[A-Za-z0-9._-]+$/.test(config.logoFileName)
          && config.logoFileName !== "."
          && config.logoFileName !== ".."
          ? config.logoFileName
          : null;
        const src = fileName ? new URL(fileName, baseUrl).href : defaultLogo;
        if (active) setImage({ src, fallback: src === defaultLogo ? null : defaultLogo, isSelfonomDefault: src === defaultLogo });
      })
      .catch(() => {
        if (active) setImage({ src: defaultLogo, fallback: null, isSelfonomDefault: true });
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [websiteUrl]);

  return (
    <span className={`directory-agent-logo${image?.isSelfonomDefault ? " selfonom-default" : ""}`} data-testid={`avatar-public-agent-${agentId}`}>
      {image
        ? <img
            src={image.src}
            alt=""
            data-selfonom-mark={image.isSelfonomDefault ? "true" : undefined}
            data-testid={`img-public-agent-logo-${agentId}`}
            onError={() => setImage((current) => current?.fallback
              ? { src: current.fallback, fallback: null, isSelfonomDefault: true }
              : null)}
          />
        : name.trim().slice(0, 1).toUpperCase() || "S"}
    </span>
  );
}

export function AgentDirectoryTable() {
  const [page, setPage] = useState(1);
  const { data, isError, isLoading, isRefetching, refetch } = useListAgents({ page }, {
    query: {
      refetchInterval: 60_000,
      staleTime: 30_000,
    },
  });
  const agents = data?.items ?? [];
  const hasNoRows = isLoading || isError || !agents.length;

  useEffect(() => {
    if (data && data.totalPages > 0 && page > data.totalPages) setPage(data.totalPages);
  }, [data, page]);

  return (
    <div className="directory-table-frame">
      <div className="directory-table-heading">
        <h3>All public agents</h3>
      </div>
      <div className="directory-table-scroll" data-testid="table-agent-directory">
        <table className={`directory-table${hasNoRows ? " directory-table-state" : ""}`}>
          <caption className="sr-only">Public agents with volume, repository, agent link, and creation date</caption>
          <colgroup>
            <col style={{ width: "29%" }} />
            <col style={{ width: "14%" }} />
            <col style={{ width: "23%" }} />
            <col style={{ width: "20%" }} />
            <col style={{ width: "14%" }} />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">Agent</th>
              <th scope="col" className="directory-volume-heading">Volume</th>
              <th scope="col">GitHub repository</th>
              <th scope="col">Agent Link</th>
              <th scope="col">Created</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td className="directory-state-cell" colSpan={5}>
                  <div className="directory-state" role="status" data-testid="status-agent-directory-loading">
                    Loading the latest agents…
                  </div>
                </td>
              </tr>
            ) : isError ? (
              <tr>
                <td className="directory-state-cell" colSpan={5}>
                  <div className="directory-state directory-state-error" role="alert" data-testid="status-agent-directory-error">
                    <p>We couldn’t load the agent directory.</p>
                    <button
                      className="directory-retry-button"
                      type="button"
                      data-testid="button-retry-agent-directory"
                      disabled={isRefetching}
                      onClick={() => void refetch()}
                    >
                      {isRefetching ? "Retrying…" : "Try again"}
                    </button>
                  </div>
                </td>
              </tr>
            ) : !agents?.length ? (
              <tr>
                <td className="directory-state-cell" colSpan={5}>
                  <div className="directory-state" role="status" data-testid="status-agent-directory-empty">
                    <strong>No public agents have been deployed yet.</strong>
                    <span>Agents will appear here after setup and public agent links are available.</span>
                  </div>
                </td>
              </tr>
            ) : (
              agents.map((agent) => (
                <tr key={agent.id} data-testid={`row-agent-${agent.id}`}>
                  <th scope="row" className="directory-agent-name" data-testid={`text-agent-name-${agent.id}`}>
                    <span className="directory-agent-identity">
                      <AgentDirectoryLogo name={agent.displayName} websiteUrl={agent.websiteUrl} agentId={agent.id} />
                      <span className="directory-agent-label">{agent.displayName}</span>
                    </span>
                  </th>
                  <td className="directory-volume-cell" data-testid={`cell-agent-volume-${agent.id}`}>
                    <span
                      title={directoryVolumePresentation(agent).title}
                      aria-label={directoryVolumePresentation(agent).label}
                    >
                      {directoryVolumePresentation(agent).formatted}
                    </span>
                  </td>
                  <td>
                    <a href={agent.repositoryUrl} target="_blank" rel="noreferrer noopener">
                      <Github aria-hidden="true" />
                      <span>View repository</span>
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </td>
                  <td>
                    <a href={agent.websiteUrl} target="_blank" rel="noreferrer noopener">
                      <span>Open agent</span>
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </td>
                  <td>
                    <time dateTime={new Date(agent.createdAt).toISOString()}>
                      {formatUtcDate(agent.createdAt)}
                    </time>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {data && data.totalPages > 1 && (
        <nav className="directory-pagination" aria-label="Agent directory pages">
          <button type="button" aria-label="Previous page" disabled={page <= 1 || isLoading} onClick={() => setPage((current) => Math.max(1, current - 1))}>
            <ChevronLeft aria-hidden="true" />
            <span>Previous</span>
          </button>
          <span aria-live="polite">Page {data.page.toLocaleString()} of {data.totalPages.toLocaleString()}</span>
          <button type="button" aria-label="Next page" disabled={page >= data.totalPages || isLoading} onClick={() => setPage((current) => Math.min(data.totalPages, current + 1))}>
            <span>Next</span>
            <ChevronRight aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
}
