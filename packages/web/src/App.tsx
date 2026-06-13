import { useEffect, useState } from "react";
import { fetchHealth } from "./api";
import type { HealthResponse } from "@alpha/shared";

type Status =
  | { kind: "loading" }
  | { kind: "connected"; data: HealthResponse }
  | { kind: "error"; message: string };

export function App() {
  const [status, setStatus] = useState<Status>({ kind: "loading" });

  useEffect(() => {
    let active = true;
    fetchHealth()
      .then((data) => {
        if (active) setStatus({ kind: "connected", data });
      })
      .catch((err: unknown) => {
        if (active) {
          setStatus({
            kind: "error",
            message: err instanceof Error ? err.message : "Unknown error",
          });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="shell">
      <section className="card">
        <p className="eyebrow">Full-stack TypeScript starter</p>
        <h1 className="title">Project Alpha</h1>
        <p className="lede">
          React and Vite on the front, an Express API on the back, joined by a
          shared type contract. The indicator below reflects the live
          connection to your server.
        </p>

        <div className={`signal signal--${status.kind}`}>
          <span className="signal__dot" aria-hidden="true" />
          <span className="signal__label">
            {status.kind === "loading" && "Checking the API\u2026"}
            {status.kind === "connected" &&
              `Connected to ${status.data.service}`}
            {status.kind === "error" && `API unreachable: ${status.message}`}
          </span>
        </div>

        {status.kind === "connected" && (
          <dl className="meta">
            <div className="meta__row">
              <dt>Status</dt>
              <dd>{status.data.status}</dd>
            </div>
            <div className="meta__row">
              <dt>Last check</dt>
              <dd>{new Date(status.data.timestamp).toLocaleTimeString()}</dd>
            </div>
          </dl>
        )}

        <ol className="next">
          <li>
            Build the UI in <code>packages/web/src/App.tsx</code>
          </li>
          <li>
            Add endpoints under <code>packages/server/src/routes</code>
          </li>
          <li>
            Define shared shapes in <code>packages/shared/src</code>
          </li>
        </ol>
      </section>
    </main>
  );
}
